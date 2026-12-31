import { api, type Account } from './account';
import { DraftBook, freshDraft, type Draft } from './draft-book';
import { guardInputs, updateWarning } from './leave-guard';
import type { Entry } from './entry-actions';
import { boards } from './boards';

export function composerDrafts(root: HTMLElement, scope: string, endpoint: string, board: string,
  thread: boolean, sync: () => void, show: () => void, closed: () => boolean) {
  const zh = root.dataset.lang === 'zh';
  const t = (a:string,b:string) => zh?a:b;
  const get = <T extends HTMLElement = HTMLElement>(name:string) => root.querySelector<T>('[data-community-'+name+']')!;
  const form = get<HTMLFormElement>('compose');
  const title = form.elements.namedItem('title') as HTMLInputElement;
  const body = form.elements.namedItem('body') as HTMLTextAreaElement;
  const select = form.elements.namedItem('board') as HTMLSelectElement;
  const note = get('draft-status');
  const versions = get('versions');
  const feedback = get('feedback');
  const copyStatus = get('copy-status');
  const carry = get<HTMLButtonElement>('continue');
  let draft = freshDraft(board);
  let book: DraftBook | undefined;
  let member: number | undefined;
  let copied = '';
  let volatile = false;
  let parentReady = true;
  let transfer = false;
  let pendingGuest: Draft | undefined;
  let suspended: { member: number; draft: Draft } | undefined;
  const text = () => [title.value,body.value].filter(Boolean).join('\n\n');
  const dirty = () => Boolean(text() && (!member || volatile) && copied!==text());
  guardInputs({label:t('未保存的发言','unsaved message'),changed:()=>Boolean(member && dirty()),clear:()=>{}});
  guardInputs({label:t('访客草稿','the guest draft'),changed:()=>!member && dirty(),clear:()=>{
    if(!member){ title.value=body.value=copied=''; pendingGuest=undefined; transfer=false; }
  }});
  guardInputs({label:t('发言修改','message edits'),changed:()=>!!root.querySelector('[data-edit-dirty=true]'),clear:()=>{}});
  function state(message='') {
    const hasText = Boolean(text());
    const copyNeeded = hasText && (!member || volatile || closed());
    get('guest-note').hidden = !copyNeeded;
    get('guest-warning').hidden = Boolean(member);
    carry.hidden = Boolean(member);
    note.textContent = message || (member && hasText ? (volatile
      ? (book?.disabled ? t('草稿保存已关闭，仅留在本页。','Saving is off. This draft stays on this page.')
        : t('草稿未能保存，请先复制再离开。','Draft could not be saved. Copy it before leaving.'))
      : t('草稿已保存在此浏览器。','Draft saved in this browser.')) : '');
    note.classList.toggle('draft-warning',volatile && hasText);
    updateWarning();
  }
  function variants() {
    versions.replaceChildren();
    const others = book?.alternatives() || [];
    versions.hidden = !others.length;
    if(!others.length)return;
    const label=document.createElement('strong');
    label.textContent=t('其他草稿 · 选择查看','Other drafts · select to review');
    versions.append(label);
    for(const item of others) {
      const button=document.createElement('button');
      button.type='button';
      button.textContent=[item.draft.title,item.draft.body].filter(Boolean).join(' · ').slice(0,80);
      button.onclick=()=>{
        if(dirty() && !confirm(t('当前草稿尚未保存。放弃并切换？','Discard the unsaved draft and switch?')))return;
        const selected=book?.restore(item.slot);
        if (selected) apply(selected);
      };
      versions.append(button);
    }
  }
  function snapshot() {
    return { ...draft, title:title.value, body:body.value, board:select.value };
  }
  function save(separate=false) {
    draft = {...snapshot(), submission:crypto.randomUUID()};
    copied=copyStatus.textContent=feedback.textContent='';
    volatile=Boolean(book && !book.save(draft,separate));
    state();
  }
  function target(entry?:Entry) {
    parentReady=true;
    get('reply').hidden=!entry;
    get('reply-name').textContent=entry ? t('回复给 ','Replying to ')+entry.name+' #'+entry.id+' · '+(entry.body||'').slice(0,88) : '';
    draft.parent=entry?.id;
  }
  function missing() {
    parentReady=false;
    get('reply').hidden=false;
    get('reply-name').textContent=t('原留言已不可用。取消回复后可改发独立留言。','Original unavailable. Cancel the reply to post separately.');
    sync();
  }
  async function restoreParent(id:number) {
    const owner=member;
    parentReady=false;
    get('reply').hidden=false;
    get('reply-name').textContent=t('正在核对回复对象','Checking reply target');
    sync();
    try {
      const {focus}=await api<{focus?:Entry}>(endpoint+'?focus='+id+'&single=1');
      if (draft.parent!==id || member!==owner)return;
      if (focus?.id===id) target(focus);
      else missing();
    } catch {
      if (draft.parent===id && owner===member) {
        const retry=document.createElement('button');
        retry.type='button';retry.textContent=t('重新核对','Retry');
        retry.onclick=()=>void restoreParent(id);
        get('reply-name').textContent=t('尚未确认回复对象。','Could not verify the original. ');
        get('reply-name').append(retry);
      }
    }
    sync();
  }
  function apply(value:Draft) {
    draft=value;
    title.value=thread?'':value.title;
    body.value=value.body;
    select.value=!thread && boards.some(b=>b.id===value.board) ? value.board : board;
    copied=copyStatus.textContent=feedback.textContent='';
    volatile=false;
    if(thread && value.parent) void restoreParent(value.parent);
    else target();
    state();
    variants();
    sync();
  }
  function identity(account:Account|null) {
    if (member===account?.member) return;
    if(member && volatile && text())suspended={member,draft:snapshot()};
    if (!member && account?.member && transfer && text()) pendingGuest=snapshot();
    else pendingGuest=undefined;
    member=account?.member;
    transfer=false;
    book=member?new DraftBook(scope+':account:'+member,board):undefined;
    const restored=book?.restore();
    if(suspended && suspended.member===member){
      apply(suspended.draft);
      volatile=Boolean(book && !book.save(draft,true));
      suspended=undefined;
      state();
    }else apply(restored || freshDraft(board));
  }
  function reply(entry?:Entry) {
    if (closed())return false;
    if (draft.parent === entry?.id) {body.focus();return true}
    if (text() && !confirm(entry
        ? t('将当前文字带入对 #'+entry.id+' 的回复？取消可继续原稿。','Move this text to a reply to #'+entry.id+'? Cancel to keep editing.')
        : t('保留文字，改为独立留言？','Keep this text as a separate message?'))) return false;
    target(entry);
    save();
    sync();
    body.focus();
    return true;
  }
  get('cancel').onclick=()=>reply();
  form.addEventListener('input',()=>save());
  get('copy-draft').onclick=async()=>{
    const value=text();
    try {
      await navigator.clipboard.writeText(value);
      if(text()!==value)return;
      copied=value;copyStatus.textContent=t('已复制','Copied');updateWarning();
    } catch { copyStatus.textContent=t('复制失败，请手动复制。','Copy failed. Please copy manually.') }
  };
  carry.onclick=()=>{
    transfer=true;
    show();
    get<HTMLButtonElement>('login-tab').click();
    const login=get('login');
    login.querySelector('input')?.focus();
    login.scrollIntoView({block:'center'});
    state(t('仅在本页登录成功后带入。','Your draft will follow a successful sign-in here.'));
  };
  root.addEventListener('submit',e=>{
    if(!(e.target instanceof HTMLFormElement) || !e.target.matches('[data-community-login],[data-community-register]') || member || !text())return;
    if(!transfer) {
      if(!confirm(t('登录后把这份访客草稿带入当前账号？取消可返回复制。','Continue this guest draft after sign-in? Cancel to go back and copy it.'))) {
        e.preventDefault(); e.stopImmediatePropagation(); body.focus();return;
      }
      transfer=true;
    }
  },true);
  root.addEventListener('community:signed-in',()=>{
    if(!pendingGuest || !member)return;
    const guest=pendingGuest;
    pendingGuest=undefined;
    const existing=Boolean(text());
    if(existing && !confirm(t('已有草稿，保留两份并继续访客草稿？','Keep both drafts and continue the guest draft?')+
      '\n\n'+text().slice(0,120)+'\n—\n'+guest.body.slice(0,120))) {
      const other = new DraftBook(scope+':account:'+member, board);
      if(other.save(guest,true,false)){variants();return}
      state(t('存储不可用。请复制访客草稿。','Storage unavailable. Copy the guest draft.'));
      window.prompt(t('访客草稿','Guest draft'),[guest.title,guest.body].filter(Boolean).join('\n'));
      return;
    }
    apply(guest);
    save(existing);
    variants();
  });
  document.addEventListener('forum:transfer',event=>{
    const detail=(event as CustomEvent<{body:string;accepted:boolean}>).detail;
    if(!detail?.body?.trim() || closed() || get<HTMLButtonElement>('continue').closest('[inert]'))return;
    const existing=Boolean(text() && body.value!==detail.body);
    if(existing && !confirm(t('现有草稿与提问不同。将提问另存为新稿？访客请先复制原稿。','Use this question as a new draft? Guests should copy the old text first.')+
      '\n\n'+text().slice(0,100)+'\n—\n'+detail.body.slice(0,100)))return;
    if(existing && dirty()){
      window.prompt(t('请先复制当前未保存的草稿，再带入提问。','Copy the current unsaved text before importing.'), text());
      return;
    }
    detail.accepted=true;
    show();
    body.value=detail.body;
    save(existing);
    variants();
    requestAnimationFrame(()=>{body.focus();body.scrollIntoView({block:'center'})});
  });
  window.addEventListener('storage',event=>{
    if(!member)return;
    if(event.key===null || event.key==='community-drafts-disabled' || event.key?.startsWith(scope+':account:'+member)) {
      if(text() && (!event.newValue || event.key==='community-drafts-disabled')) {
        volatile = !book?.versions().some(item=>item.draft.submission===draft.submission);
        state();
      }
      variants();
    }
  });
  return {
    identity, reply, missing, state, snapshot,
    prepareSubmission:()=>{
      // Older drafts may have been saved before submission IDs were persisted.
      const current=snapshot();
      if(book) volatile=!book.save(current);
      state();
      return current;
    },
    ready:()=>parentReady,
    cleared:(id:string)=>{
      if (draft.submission!==id)return;
      book?.save(freshDraft(board));
      apply(freshDraft(board));
    },
    expired:()=>{ feedback.textContent=t('请登录原账号找回草稿。','Sign back in to the same account to restore the saved draft.') },
    uncertain:()=>state(t('未收到发布结果。重试会核对这一次提交，避免重复发帖。','No receipt yet. Retry to check this submission without posting twice.')),
  };
}

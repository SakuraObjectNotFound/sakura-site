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
  const suspended = new Map<number,Draft>();
  const beforeReplace=new Map<number,Draft>();
  let activeScope = scope;
  const boardScopes = ['community-draft:forum', ...boards.map(b=>'community-draft:forum:'+b.id)];
  const savedKey = (name:string)=>name+':account:'+member;
  const pending = get('pending');
  const shelf = get('board-drafts');
  let lastOwner: number | undefined;
  let restoring = 0;
  const text = () => [title.value,body.value].filter(Boolean).join('\n\n');
  const dirty = () => Boolean(text() && (!member || volatile) && copied!==text());
  guardInputs({label:t('未保存的发言','unsaved message'),changed:()=>Boolean(member && dirty()),clear:()=>{}});
  guardInputs({label:t('访客草稿','the guest draft'),changed:()=>!member && dirty(),clear:()=>{
    if(!member){ title.value=body.value=copied=''; pendingGuest=undefined; transfer=false; }
  }});
  guardInputs({label:t('本页临时草稿','temporary drafts'),changed:()=>Boolean(pendingGuest || suspended.size || beforeReplace.size),
    clear:()=>{pendingGuest=undefined; suspended.clear(); beforeReplace.clear(); pending.replaceChildren()}});
  function button(label:string,run:()=>void) {
    const b=document.createElement('button');
    b.type='button'; b.textContent=label; b.onclick=run;
    return b;
  }
  const keep = button(t('保留本页版本','Keep this version'),()=>{
    if (!book || !volatile || !text()) return;
    // Keeping an unchanged draft must not invalidate a pending post receipt.
    volatile=!book.save(snapshot());
    state();
    variants();
  });
  keep.hidden=true;
  get('copy-draft').before(keep);
  function showPending() {
    pending.replaceChildren();
    pending.hidden=!pendingGuest;
    if (!pendingGuest) return;
    const guest=pendingGuest;
    const message=document.createElement('strong');
    message.textContent=t('本页还有访客草稿，尚未带入账号。','A guest draft is still on this page, separate from the account.');
    const finish=()=>{pendingGuest=undefined;showPending();updateWarning()};
    pending.append(message,button(t('带入并保留两份','Continue guest draft, keep both'),()=>{
      if (!member || closed()) return;
      if (text() && volatile && dirty()) { message.textContent=t('当前文字还没保存，请先复制或合并。','Save or copy your current text first.');return }
      const separate=Boolean(text());
      apply(guest);save(separate);variants();finish();body.focus();
    }),button(t('复制访客草稿','Copy guest draft'),async()=>{
      const value=[guest.title,guest.body].filter(Boolean).join('\n\n');
      try {
        await navigator.clipboard.writeText(value);
        message.textContent=t('已复制。可继续带入或丢弃本页副本。','Copied. Continue or discard this copy.');
      }catch{ if(pendingGuest===guest) window.prompt(t('请手动复制','Copy manually'),value) }
    }),button(t('丢弃访客草稿','Discard guest draft'),()=>{
      if(confirm(t('丢弃这份访客草稿？','Discard this guest draft?')))finish();
    }));
  }
  function showShelf() {
    shelf.replaceChildren();
    shelf.hidden=true;
    if (!member || thread) return;
    for (const name of boardScopes) {
      if (name===activeScope) continue;
      const source=new DraftBook(savedKey(name),board);
      for (const item of source.versions()) {
        const boardName=boards.find(b=>b.id===item.draft.board)?.[zh?'zh':'en'];
        const label=[boardName, item.draft.title || item.draft.body].filter(Boolean).join(' · ').slice(0,90);
        if(shelf.hidden) {
          shelf.hidden=false;
          shelf.append(t('我的草稿 · 其他板块','My drafts · other boards'));
        }
        shelf.append(button(label,()=>{
          if (dirty() && !confirm(t('放弃当前未保存的文字？','Discard the unsaved text?')))return;
          const selected=source.restore(item.slot);
          if (!selected) { variants();return }
          activeScope=name;
          book=source;
          try { sessionStorage.setItem('forum-open:'+savedKey(scope),name) } catch {}
          apply(selected); title.focus();
        }));
      }
    }
  }
  function state(message='') {
    const hasText = Boolean(text());
    const copyNeeded = hasText && (!member || volatile || closed());
    get('guest-note').hidden = !copyNeeded;
    get('guest-warning').hidden = Boolean(member);
    get('conditions').hidden = Boolean(member);
    carry.hidden = Boolean(member);
    keep.hidden = !member || !volatile || !hasText || Boolean(book?.disabled);
    note.textContent = message || (member && hasText ? (volatile
      ? (book?.disabled ? t('草稿保存已关闭，仅留在本页。','Saving is off. This draft stays on this page.')
        : t('草稿未能保存，请先复制再离开。','Draft could not be saved. Copy it before leaving.'))
      : t('草稿已保存在此浏览器。','Draft saved in this browser.')) : '');
    note.classList.toggle('draft-warning',volatile && hasText);
    updateWarning();
  }
  function variants() {
    versions.replaceChildren();
    showShelf();
    const others = book?.alternatives() || [];
    const previous=beforeReplace.get(member||0);
    versions.hidden=!others.length && !previous;
    if(versions.hidden)return;
    const label=document.createElement('strong');
    label.textContent=t('其他草稿 · 选择查看','Other drafts · select to review');
    versions.append(label);
    if(previous) {
      const owner=member||0;
      versions.append(button(t('换回替换前的正文','Switch back to the previous text'),()=>{
        if ((member||0)!==owner) return;
        beforeReplace.set(owner,snapshot());
        apply(previous);
        save(true);
      }), button(t('丢弃替换前的副本','Discard previous copy'),()=>{
        if(!confirm(t('丢弃替换前的正文？','Discard the previous text?')))return;
        beforeReplace.delete(owner);variants();updateWarning();
      }));
    }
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
    const slot=book?.selected;
    draft = {...snapshot(), submission:crypto.randomUUID()};
    copied=copyStatus.textContent=feedback.textContent='';
    volatile=Boolean(book && !book.save(draft,separate));
    state();
    if(slot!==book?.selected || !text()) variants();
  }
  function target(entry?:Entry) {
    parentReady=true;
    get('reply').hidden=!entry;
    get('reply-name').textContent=entry ? t('回复给 ','Replying to ')+entry.name+' #'+entry.id+' · '+(entry.body||'').slice(0,88) : '';
    draft.parent=entry?.id;
    draft.parent_revision=entry?.revision;
  }
  function missing() {
    parentReady=false;
    get('reply').hidden=false;
    get('reply-name').textContent=t('原留言已不可用。取消回复后可改发独立留言。','Original unavailable. Cancel the reply to post separately.');
    sync();
  }
  async function restoreParent(id:number) {
    const owner=member;
    const check=++restoring;
    parentReady=false;
    get('reply').hidden=false;
    get('reply-name').textContent=t('正在核对回复对象','Checking reply target');
    sync();
    try {
      const {focus}=await api<{focus?:Entry}>(endpoint+'?focus='+id+'&single=1');
      if (check!==restoring || draft.parent!==id || member!==owner)return;
      if (!focus || focus.id!==id) missing();
      else if (focus.revision===(draft.parent_revision ?? 0)) {
        target(focus);
      } else {
        const label=get('reply-name');
        label.textContent=t('上文已修改，请重新核对。','The original has changed. Review it before replying.');
        const content=document.createElement('span');
        content.className='community-body';
        content.textContent=focus.body||'';
        label.append(content,button(t('已核对，继续回复','I reviewed it. Continue'),()=>{
          if(check!==restoring || owner!==member || draft.parent!==id)return;
          target(focus); save(); sync(); body.focus();
        }));
      }
    } catch {
      if (check===restoring && draft.parent===id && owner===member) {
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
    if(member && volatile && text())suspended.set(member,snapshot());
    if(!member && account?.member && text()) pendingGuest=snapshot();
    member=account?.member;
    lastOwner=member || lastOwner;
    activeScope=scope;
    if(member && !thread) try {
      const name=sessionStorage.getItem('forum-open:'+savedKey(scope));
      if(name && boardScopes.includes(name)) activeScope=name;
    }catch{}
    book=member?new DraftBook(savedKey(activeScope),board):undefined;
    let restored=book?.restore();
    if (!restored && member && activeScope!==scope) {
      activeScope=scope;
      book=new DraftBook(savedKey(scope),board);
      restored=book.restore();
    }
    const own=member && suspended.get(member);
    if(member && own){
      apply(own);
      volatile=Boolean(book && !book.save(draft,true));
      suspended.delete(member);
      state();
    }else if(!member && pendingGuest) {
      const guest=pendingGuest;
      pendingGuest=undefined;
      apply(guest);
    }else apply(restored || freshDraft(board));
    showPending();
    transfer=false;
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
    // Only this page's successful login can complete its explicit transfer.
    const guest=pendingGuest;
    const existing=Boolean(text());
    if(existing && (volatile || !confirm(t('保留两份，继续写访客草稿？取消可稍后选择。','Keep both and continue your guest draft? Cancel to choose later.')))){
      showPending();return;
    }
    pendingGuest=undefined;
    showPending();
    apply(guest);
    save(existing);
    variants();
  });
  document.addEventListener('forum:transfer',event=>{
    const detail=(event as CustomEvent<{body:string;accepted:boolean;choice?:string;existing?:string;error?:string}>).detail;
    if(!detail?.body?.trim() || closed() || carry.closest('[inert]'))return;
    const existing=Boolean(body.value && body.value!==detail.body);
    if(existing && detail.choice==='replace' && beforeReplace.has(member || 0)){
      detail.error=t('请先处理上一次替换的副本，或选择追加。','Review the previous copy first, or append instead.');
      return;
    }
    if(existing && (!detail.choice || detail.existing!==body.value)) {
      detail.existing=body.value;return;
    }
    const next=existing && detail.choice==='append'?body.value+'\n\n'+detail.body:detail.body;
    if(next.length>body.maxLength){
      detail.error=t('合并后超过 3000 字。两份原稿都在，请精简后再试。','Over 3,000 characters. Both drafts are intact. Shorten the text first.');
      return;
    }
    detail.accepted=true;
    show();
    const original=snapshot();
    body.value=next;
    save(existing && detail.choice==='replace');
    if(existing && detail.choice==='replace' && (!member || volatile)) {
      beforeReplace.set(member || 0,original);
      updateWarning();
    }
    variants();
    requestAnimationFrame(()=>{body.focus();body.scrollIntoView({block:'center'})});
  });
  window.addEventListener('storage',event=>{
    if(!member || !book)return;
    const key=event.key;
    const settings=key===null || key==='community-drafts-disabled';
    const belongs=(scope:string)=>key===savedKey(scope) || key?.startsWith(savedKey(scope)+':version:');
    if(!settings && !belongs(activeScope) && (thread || !boardScopes.some(belongs)))return;
    if(text() && (settings || key===book.selected)) {
      const status=book.status(draft.submission);
      volatile=status!=='saved';
      state(status==='changed'
        ? t('其他标签页已改写这份草稿。本页版本尚未保存。','Another tab changed this draft. This version is unsaved.')
        : status==='cleared'
          ? t('浏览器中的草稿已清除。文字仅留在本页。','This draft was cleared from the browser. Your text is only on this page.')
          : '');
    }
    variants();
  });
  return {
    identity, reply, missing, state, snapshot, restoreParent,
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
      if(!thread && member) {
        try { sessionStorage.removeItem('forum-open:'+savedKey(scope)); } catch {}
        activeScope=scope;
        book=new DraftBook(savedKey(scope),board);
      }
      apply(freshDraft(board));
    },
    expired:()=>{
      const temp=lastOwner && suspended.has(lastOwner);
      feedback.textContent=temp
        ? t('草稿只在本页。请勿刷新或离开，在本页重新登录原账号继续。','Draft kept on this page only. Do not refresh or leave. Sign back in here with the original account.')
        : t('请登录原账号找回浏览器保存的草稿。','Sign back in to the same account to restore the saved draft.');
    },
    uncertain:()=>state(t('未收到发布结果。重试会核对这一次提交，避免重复发帖。','No receipt yet. Retry to check this submission without posting twice.')),
  };
}

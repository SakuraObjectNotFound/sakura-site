import { guardInputs, updateWarning } from '../community/leave-guard';

type Translate = (zh:string, en:string) => string;
type Draft = {
  label:string;
  template:string;
  value:string;
  count:number;
  confirmed:boolean;
  edited:number;
  copied?:string;
};

const limit = 350;

// Keep the original range identity in memory. Only an index goes into the selector.
export function articleDrafts(panel:HTMLElement, t:Translate) {
  const trigger = panel.querySelector<HTMLButtonElement>('[data-prepare]')!;
  const dialog = panel.querySelector('dialog')!;
  const editor = dialog.querySelector('textarea')!;
  const status = dialog.querySelector('output')!;
  const selector = dialog.querySelector<HTMLSelectElement>('[data-drafts]')!;
  const count = dialog.querySelector<HTMLElement>('[data-count]')!;
  const excerpt = dialog.querySelector<HTMLElement>('[data-excerpt]')!;
  const copy = dialog.querySelector<HTMLButtonElement>('[data-copy]')!;
  const discuss = dialog.querySelector('a')!;
  const article = panel.closest('article')!;
  const drafts = new Map<string,Draft>();
  let current = '';
  let serial = 0;
  let lastEdit = 0;
  let original:Range|undefined;
  let quote:ReturnType<typeof selection>;

  function selection() {
    const selected = getSelection();
    if (!selected?.rangeCount || selected.isCollapsed) return;
    const r = selected.getRangeAt(0);
    const value = selected.toString();
    if (!value.trim() || !article) return null;
    const parallel = article.querySelector<HTMLElement>('[data-parallel]');
    let source = '';
    if (parallel && r.intersectsNode(parallel)) {
      if (!parallel.querySelector('.parallel-copy')?.contains(r.commonAncestorContainer)) return null;
      source = '\n'+t('英文译文','Chinese original')+' · '+parallel.dataset.parallel;
    } else if (![...article.querySelectorAll('.prose, [data-quote-source]')]
        .some(el=>el.contains(r.commonAncestorContainer))) return null;
    const prefix = document.createRange();
    prefix.selectNodeContents(article);
    prefix.setEnd(r.startContainer,r.startOffset);
    return {key:JSON.stringify([source,prefix.toString().length,value]),value,source,range:r.cloneRange()};
  }

  function create(selected?:NonNullable<ReturnType<typeof selection>>) {
    const key = selected?.key ?? 'draft-'+(++serial);
    if (drafts.has(key)) return key;
    const chars = Array.from(selected?.value ?? '');
    const clipped = chars.slice(0,limit).join('');
    const lines = selected ? selected.source+'\n> '+clipped.replaceAll('\n','\n> ') : '';
    const template = t('读到《'+panel.dataset.title+'》','Reading “'+panel.dataset.title+'”')+
      lines+'\n\n'+t('我想讨论的是','What I would like to discuss')+'\n';
    const label = selected ? chars.slice(0,36).join('').replace(/\s+/g,' ') : t('新提问','New question');
    drafts.set(key,{label,template,value:template,count:chars.length,confirmed:chars.length<=limit,edited:0});
    return key;
  }

  function show(key:string) {
    current=key;
    const draft=drafts.get(key)!;
    selector.replaceChildren(...[...drafts.values()].map((entry,i)=>{
      const size=entry.count ? ' ('+entry.count+')' : '';
      return new Option((i+1)+size+' · '+entry.label,String(i));
    }));
    selector.selectedIndex=[...drafts.keys()].indexOf(key);
    editor.value=draft.value;
    editor.readOnly=!draft.confirmed;
    excerpt.hidden=draft.confirmed;
    copy.disabled=discuss.hidden=!draft.confirmed;
    const n=draft.count;
    const included=Math.min(n,limit);
    count.textContent=!n ? '' : !draft.confirmed
      ? t('已选 '+n+' 字，预览前 350 字。请确认节选或缩小选区。','Selected '+n+' characters. Previewing 350. Confirm the excerpt or select less.')
      : t('已选 '+n+' 字，引用 '+included+' 字。','Selected '+n+' characters. Quoted '+included+'.');
    status.textContent='';
    if (!dialog.open) dialog.showModal();
    if (draft.confirmed) {
      editor.focus();
      editor.setSelectionRange(editor.value.length,editor.value.length);
    } else {
      editor.scrollTop=0;
      excerpt.querySelector('button')!.focus();
    }
    dialog.scrollTop=0;
  }

  function changed(d:Draft) {
    return !!d.value.trim() && d.value!==d.template && d.value!==d.copied;
  }
  function recent() {
    return [...drafts].filter(([,d])=>d.value.trim() && d.value!==d.template)
      .sort(([,a],[,b])=>b.edited-a.edited)[0]?.[0];
  }
  guardInputs({
    label:t('未复制的提问草稿','uncopied questions'),
    changed:()=>[...drafts.values()].some(changed),
    clear:()=>{
      drafts.clear();
      quote=undefined;
      original=undefined;
      current=editor.value=status.textContent=count.textContent='';
      selector.replaceChildren();
      dialog.close();
    }
  });

  trigger.addEventListener('pointerdown',()=>{quote=selection()});
  trigger.addEventListener('pointercancel',()=>{quote=undefined});
  trigger.addEventListener('click',event=>{
    const selected=event.detail && quote!==undefined ? quote : selection();
    quote=undefined;
    original=selected?.range;
    show(selected ? create(selected) : recent() ?? create());
    if (selected===null) status.textContent=t('未能引用，请只选择正文或对读文字。','Could not quote. Select only the article or the parallel text.');
  });
  editor.addEventListener('input',()=>{
    const draft=drafts.get(current)!;
    draft.value=editor.value;
    draft.edited=++lastEdit;
    status.textContent='';
    updateWarning();
  });
  // Do not leave untouched templates in the list.
  function remember() {
    const draft=drafts.get(current);
    if (!draft) return;
    if (!draft.value.trim() || draft.value===draft.template) drafts.delete(current);
  }
  dialog.addEventListener('close',remember);
  selector.addEventListener('change',()=>{
    const key=[...drafts.keys()][selector.selectedIndex];
    remember();
    show(key);
  });
  dialog.querySelector('[data-new]')!.addEventListener('click',()=>{
    remember();
    show(create());
  });
  dialog.querySelector('[data-discard]')!.addEventListener('click',()=>{
    if (changed(drafts.get(current)!) && !confirm(t('丢弃这条未复制的草稿？','Discard this uncopied draft?'))) return;
    drafts.delete(current);
    updateWarning();
    show(recent() ?? create());
  });
  dialog.querySelector('[data-use]')!.addEventListener('click',()=>{
    drafts.get(current)!.confirmed=true;
    show(current);
  });
  dialog.querySelector('[data-reselect]')!.addEventListener('click',()=>{
    dialog.close();
    if (!original?.startContainer.isConnected) return;
    const selection=getSelection();
    selection?.removeAllRanges();
    selection?.addRange(original);
    window.scrollBy({top:original.getBoundingClientRect().top-innerHeight*.35,behavior:'instant'});
  });
  discuss.addEventListener('click',()=>dialog.close());
  copy.addEventListener('click',async()=>{
    const draft=drafts.get(current)!;
    const value=draft.value;
    try {
      await navigator.clipboard.writeText(value);
      draft.copied=value;
      updateWarning();
      if (draft===drafts.get(current) && value===draft.value) status.textContent=t('已复制，尚未发布。','Copied. Nothing has been posted.');
    } catch {
      if (draft!==drafts.get(current)) return;
      editor.focus();
      editor.select();
      status.textContent=t('请手动复制选中文本。','Please copy the selection.');
    }
  });
}

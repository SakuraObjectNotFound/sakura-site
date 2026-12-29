const zh=document.documentElement.lang.startsWith('zh');
const t=(cn:string,en:string)=>zh?cn:en;
export type Backup={name:string,text:string,label?:string}|HTMLAnchorElement;
export function ask(label:string, files:Backup[], proceed:()=>void, note='') {
  const box=document.querySelector<HTMLDialogElement>('#tool-guard')!;
  if(box.open)return;
  const list=box.querySelector('#guard-files')!;
  const urls:string[]=[];
  const next=box.querySelector<HTMLButtonElement>('#guard-proceed')!;
  const cancel=box.querySelector<HTMLButtonElement>('#guard-cancel')!;
  box.querySelector('#guard-message')!.textContent=note||(files.length
    ?t('继续会丢失当前内容。可先下载，再决定是否继续。','Continuing will discard your work. Download a copy first.')
    :t('继续会丢失当前内容。','Continuing will discard your work.'));
  for(const file of files) {
    const a=document.createElement('a');
    if(file instanceof HTMLAnchorElement) {
      a.href=file.href;
      a.download=file.download;
    } else {
      a.href=URL.createObjectURL(new Blob([file.text],{type:'text/plain;charset=utf-8'}));
      urls.push(a.href);
      a.download=file.name;
    }
    const title=file instanceof HTMLAnchorElement?t('下载结果','Download result')+' · '+a.download:file.label||a.download;
    a.textContent='↓ '+title;
    list.append(a);
  }
  const close=()=>{
    box.close();
    list.replaceChildren();
    next.onclick=cancel.onclick=box.oncancel=null;
    for(const url of urls)setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  cancel.onclick=close;
  box.oncancel=e=>{e.preventDefault();close()};
  next.textContent=label;
  next.onclick=()=>{close();proceed()};
  box.showModal();
}

// The same page may hold several tools. Protect edits even in hidden panels.
export function guardLinks(dirty:()=>boolean, copies:()=>Backup[]) {
  let leaving=false;
  window.addEventListener('pageshow',()=>leaving=false);
  window.addEventListener('beforeunload',e=>{
    if(!leaving&&dirty()){e.preventDefault();e.returnValue=''}
  });
  window.addEventListener('click',event=>{
    if(leaving||event.defaultPrevented||event.button||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
    const link=event.target instanceof Element&&event.target.closest<HTMLAnchorElement>('a[href]');
    if(!link||link.hasAttribute('download')||link.target==='_blank'||!/^https?:$/.test(link.protocol))return;
    if(link.pathname===location.pathname&&link.search===location.search&&link.hash)return;
    if(!dirty())return;
    event.preventDefault();event.stopImmediatePropagation();
    ask(t('放弃并离开','Discard and leave'),copies(),()=>{
      leaving=true;
      link.click();
      setTimeout(()=>leaving=false,1200);
    });
  },true);
}

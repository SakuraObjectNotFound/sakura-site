// Collect the effects of one navigation before changing any form.
type Guard = {
  label: string;
  changed: () => boolean;
  languageOnly?: boolean;
  clear: () => void;
};
const guards: Guard[] = [];
let leaving = false;
function warn(event: BeforeUnloadEvent) {
  if (leaving || !guards.some(g => !g.languageOnly && g.changed())) return;
  event.preventDefault();
  event.returnValue = true;
}
export function updateWarning() {
  if (guards.some(g => !g.languageOnly && g.changed())) window.addEventListener('beforeunload',warn);
  else window.removeEventListener('beforeunload',warn);
}
export function guardInputs(guard: Guard) {
  guards.push(guard);
}
window.addEventListener('click', event => {
  if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target==='_blank' || link.hasAttribute('download')) return;
  const url=new URL(link.href);
  if (!/^https?:$/.test(url.protocol) || url.origin+url.pathname+url.search===location.origin+location.pathname+location.search) return;
  const switching=link.hasAttribute('data-language-switch');
  const affected=guards.filter(g => (switching || !g.languageOnly) && g.changed());
  if (!affected.length) return;
  const zh=document.documentElement.lang.startsWith('zh');
  const names=[...new Set(affected.map(g=>g.label))].join(zh?'、':', ');
  const message=zh ? '离开将清空'+names+'。取消可返回检查或复制草稿。' : 'Leaving clears '+names+'. Cancel to review or copy a draft.';
  if (!window.confirm(message)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  leaving=true;
  // A later handler or a failed navigation can still keep the user here.
  window.setTimeout(()=>{leaving=false},1000);
},true);
window.addEventListener('pagehide',()=>{
  for(const guard of guards) guard.clear();
  updateWarning();
});
window.addEventListener('pageshow',()=>{leaving=false});

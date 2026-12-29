import {courseLength} from '../data/energy';
export type RecordState={draft?:string;passed?:boolean;seen?:boolean;again?:boolean;resolved?:boolean};
const cache=new Map<string,RecordState>();
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
export function read(id:string):RecordState {
  try{
    const raw=JSON.parse(localStorage.getItem('energy:1:'+id)||'null');
    if(raw&&typeof raw==='object')return raw;
  }catch{}
  return {};
}
export function state(id:string):RecordState {
  return cache.get(id)??read(id);
}
function warn(event:BeforeUnloadEvent){
  event.preventDefault();
  event.returnValue='';
}
export function pending(id:string,value?:RecordState){
  if(value)cache.set(id,value);
  else cache.delete(id);
  if(cache.size)window.addEventListener('beforeunload',warn);
  else window.removeEventListener('beforeunload',warn);
  const list=document.querySelector<HTMLElement>('[data-save-list]');
  if(!list)return;
  list.hidden=!cache.size;
  list.replaceChildren(t('离开前请处理未保存的练习。','Resolve unsaved exercises before leaving. '));
  for(const key of cache.keys()){
    const link=document.createElement('a');
    link.href='#'+key;
    link.textContent=document.querySelector<HTMLOptionElement>('[data-room] option[value="'+key+'"]')?.text??key;
    list.append(document.createElement('br'),link);
  }
}
export function save(id:string,value:RecordState){
  try{
    localStorage.setItem('energy:1:'+id,JSON.stringify(value));
    pending(id);
    return true;
  }catch{pending(id,value);return false}
}
export function refresh(){
  document.querySelectorAll<HTMLElement>('[data-badge]').forEach(el=>{
    const row=state(el.dataset.badge!);
    el.textContent=row.passed?t('✓ 答对','✓ Solved'):row.seen?t('待重做','Retry'):'';
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-resume]').forEach(el=>{
    const key=el.dataset.resume!;
    const ids=Array.from({length:courseLength(key)},(_,i)=>key+'-'+String(i+1).padStart(2,'0'));
    const todo=ids.filter(id=>!state(id).passed);
    const done=ids.length-todo.length;
    el.hash=todo[0]||ids[0];
    el.textContent=(done===ids.length?t('全部答对 · 回顾','Review'):done?t('继续练习','Resume'):t('开始练习','Practice'))+' · '+done+'/'+ids.length;
  });
}
window.addEventListener('pageshow',refresh);
window.addEventListener('storage',refresh);
refresh();

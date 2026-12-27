import {courseLength} from '../data/energy';
export type RecordState={draft?:string;passed?:boolean;seen?:boolean};
const cache=new Map<string,RecordState>();
const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
export function state(id:string):RecordState {
  try{
    const raw=JSON.parse(localStorage.getItem('energy:1:'+id)||'null');
    if(raw&&typeof raw==='object')return raw;
  }catch{}
  return cache.get(id)??{};
}
export function save(id:string,value:RecordState){
  cache.set(id,value);
  try{localStorage.setItem('energy:1:'+id,JSON.stringify(value))}
  catch{document.querySelectorAll<HTMLElement>('[data-local]').forEach(n=>n.textContent=t('浏览器限制了存储，离开本页后记录可能丢失。','Storage is unavailable. Your progress may be lost on leaving this page.'))}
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

import { practiceHref, practiceLanguage } from '../lab/practice-language';
import type { learningMenu } from '../data/learning-menu';

export const lastPathKey=(suffix='')=>'sakura:last-path:v1'+suffix;
const nextKey=(id:string,suffix:string)=>'sakura:next-step:v1:'+id+suffix;

export function rememberStep(id:string,next:string|undefined,suffix:string) {
  try{
    localStorage.setItem(lastPathKey(suffix),id);
    if(next)localStorage.setItem(nextKey(id,suffix),next);
    else localStorage.removeItem(nextKey(id,suffix));
  }catch{ /* 续学入口仅为快捷方式，进度仍由原记录决定。 */ }
}

export function nextStep<T>(id:string,suffix:string,todo:T[],key:(step:T)=>string) {
  try{
    const next=localStorage.getItem(nextKey(id,suffix));
    if(next)return todo.find(step=>key(step)===next)??todo[0];
  }catch{ /* 存储不可用时回到第一项未完成的练习。 */ }
  return todo[0];
}

export function choosePath<T extends {id:string}>(paths:T[],last:string|null|undefined,active:(p:T)=>boolean) {
  const previous=paths.find(row=>row.id===last);
  return previous&&active(previous)?previous:paths.find(active)??previous??paths[0];
}

export function resumeLearning(menu:ReturnType<typeof learningMenu>,zh:boolean) {
  function read(key:string){
    try {
      const values=JSON.parse(localStorage.getItem(key)??'[]');
      if(Array.isArray(values))return new Set<string>(values);
    } catch { /* New visitor or storage disabled. */ }
    return new Set<string>();
  }
  let last:string|null;
  try{last=localStorage.getItem(lastPathKey())}catch{return}
  const manual=read('sakura:steps:v1'), code=read('sakura:code-steps:v1'),ai=read('sakura:ai-solved:v1');
  const eligible=menu.map(({id,name,steps})=>{
    const prefix=id==='java'?'java:':id==='coding'?'py:':'';
    const done=prefix?code:id==='practice'?ai:manual;
    const todo=steps.filter(s=>!done.has(prefix+s.id));
    return {id,name,total:steps.length,count:steps.length-todo.length,next:nextStep(id,'',todo,s=>s.id)};
  }).filter(row=>row.count>0&&row.next);
  const route=choosePath(eligible,last,()=>true);
  if(!route)return;
  const {id,name,count,total,next}=route;
  const href=(zh?'/zh/':'/')+next.href;
  return {id,name,count,total,title:next.title,href:id==='practice'?practiceHref(href,practiceLanguage()):href};
}

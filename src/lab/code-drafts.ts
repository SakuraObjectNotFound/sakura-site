export type Draft = {text:string; base:string|null; deleted?:boolean};
export const tabKey = (key:string) => key.replace('sakura:code:v1:', 'sakura:tab-code:v1:');
const courseKey=(key:string)=>key.replace('sakura:code:v1:', 'sakura:draft-path:v1:');

export function setDraftPath(key:string,path?:string){
  try{
    if(path)localStorage.setItem(courseKey(key),path);
    else localStorage.removeItem(courseKey(key));
  }catch{ /* 课程入口是可选元数据。 */ }
}

export function draftHref(root:string,id:string,mode:string,solo=false){
  const query=new URLSearchParams();
  try{
    const path=localStorage.getItem(courseKey('sakura:code:v1:'+id+':'+mode+(solo?':solo':'')));
    if((mode==='java'&&path==='java')||(mode==='py'&&path==='coding'))query.set('path',path);
  }catch{ /* 旧稿默认从题库打开。 */ }
  if(solo)query.set('study','solo');
  return root+'ai/lab/code/'+(query.size?'?'+query:'')+'#'+id+'/'+mode;
}

export function removeDraft(key:string){
  localStorage.removeItem(key);
  setDraftPath(key);
  try{
    const last=JSON.parse(localStorage.getItem('desk-last-draft')||'null');
    if(last&&key==='sakura:code:v1:'+last.id+':'+last.mode)localStorage.removeItem('desk-last-draft');
  }catch{ /* 旧版快捷入口可缺失。 */ }
}

export function downloadDraft(source:string,id:string,mode:string,solo:boolean){
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([source],{type:'text/plain;charset=utf-8'}));
  link.download=id+(solo?'-solo':'')+'-copy.'+mode;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
}

// 比对编辑起点和当前版本，重复保存同一内容无需冲突处理。
export function diverged(base:string|null, latest:string|null, text:string) {
  return base!==latest && text!==latest;
}

export function tabDrafts() {
  const memory=new Map<string,Draft|null>();
  const unprotected=new Set<string>();
  const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''};
  function put(key:string, value:Draft|null){
    memory.set(key,value);
    let retained=false;
    try{
      if(value)sessionStorage.setItem(tabKey(key), JSON.stringify(value));
      else sessionStorage.removeItem(tabKey(key));
      unprotected.delete(key);
      retained=true;
    }catch{
      if(value)unprotected.add(key);
      else unprotected.delete(key);
    }
    if(unprotected.size)window.addEventListener('beforeunload',warn);
    else window.removeEventListener('beforeunload',warn);
    return retained;
  }
  function get(key:string):Draft|undefined {
    if(memory.has(key))return memory.get(key)??undefined;
    try{
      const item=JSON.parse(sessionStorage.getItem(tabKey(key))||'null');
      if(typeof item?.text==='string'&&(item.base===null||typeof item.base==='string'))return item;
    }catch{ /* 不可用时只在页面内恢复。 */ }
  }
  return {put,get,unsafe:(key:string)=>unprotected.has(key),firstUnsafe:()=>unprotected.values().next().value};
}

// 同源标签共享同一把锁。旧浏览器仍在写入前核对草稿。
export function withDraftLock(key:string, action:()=>void) {
  if(navigator.locks)return navigator.locks.request(key,action);
  action();
}

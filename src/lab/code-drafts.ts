export type Draft = {text:string; base:string|null};
export const tabKey = (key:string) => key.replace('sakura:code:v1:', 'sakura:tab-code:v1:');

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
  return {put,get};
}

// 同源标签共享同一把锁。旧浏览器仍在写入前核对草稿。
export function withDraftLock(key:string, action:()=>void) {
  if(navigator.locks)return navigator.locks.request(key,action);
  action();
}

const key='sakura:steps:v1';
const pendingKey='sakura:pending-steps:v1';
let memory:Record<string,boolean>={};
let tabUnavailable=false;

function pending(){
  if(!tabUnavailable)try{
    const saved=JSON.parse(sessionStorage.getItem(pendingKey)??'{}');
    if(saved&&typeof saved==='object'&&!Array.isArray(saved))memory=saved;
  }catch{tabUnavailable=true}
  return memory;
}
function storePending(changes:Record<string,boolean>){
  memory=changes;
  try{
    if(Object.keys(changes).length)sessionStorage.setItem(pendingKey,JSON.stringify(changes));
    else sessionStorage.removeItem(pendingKey);
    tabUnavailable=false;
  }catch{tabUnavailable=true}
}
function stored(){
  const rows=JSON.parse(localStorage.getItem(key)??'[]');
  if(!Array.isArray(rows))throw Error('Invalid reading record');
  return new Set<string>(rows.filter(item=>typeof item==='string'));
}

export function readingMarks(zh:boolean){
  let done:Set<string>,warning='';
  try{done=stored()}catch{
    done=new Set();
    warning=zh?'本机进度暂时无法读取。':'Local reading progress is unavailable.';
  }
  const changes=Object.entries(pending());
  for(const [id,value] of changes)value?done.add(id):done.delete(id);
  if(changes.length)warning=tabUnavailable
    ? (zh?'未保存到本机，仅本页可见。':'Not saved. Changes are visible on this page only.')
    : (zh?'未保存到本机，已读标记仅在本标签页暂存。':'Not saved locally. Reading changes are temporary in this tab.');
  return {done,warning};
}

// 只合并本标签修改过的项目，避免覆盖其他标签新勾选的进度。
export function saveReadingMark(id:string,value:boolean){
  const changes={...pending(),[id]:value};
  try{
    const done=stored();
    for(const [step,checked] of Object.entries(changes))checked?done.add(step):done.delete(step);
    localStorage.setItem(key,JSON.stringify([...done]));
    storePending({});
    return true;
  }catch{
    storePending(changes);
    return false;
  }
}

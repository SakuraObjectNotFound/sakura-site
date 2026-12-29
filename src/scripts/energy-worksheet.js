// Only modified cells participate in a save. Reading a step never publishes a draft.
export function mergeEdits(saved,changes,groups){
 const values=[...saved.v],steps=new Set(saved.steps),conflicts=[];
 for(const [index,change] of changes){
  const remote=values[index]??'';
  if(change.epoch!==(saved.epoch??0)||remote!==change.from&&remote!==change.value){
   conflicts.push({index,local:change.value,remote});
   continue;
  }
  values[index]=change.value;
  steps.delete(groups[index]);
 }
 return {record:{...saved,v:values,steps:[...steps]},conflicts};
}

export function worksheet({key,fields,groups,decode,encode,render,unavailable}){
 const zh=document.documentElement.lang.startsWith('zh');
 const text=(a,b)=>zh?a:b;
 const pending=new Map(),backup=key+':pending';
 const read=()=>decode(JSON.parse(localStorage.getItem(key)||'null'));
 let base=decode(null),held,warning,timer;
 const run=fn=>{
  try{if(navigator.locks)navigator.locks.request(key,()=>fn()).catch(unavailable);else fn()}
  catch{unavailable()}
 };
 const keep=()=>{
  try{
   if(pending.size)sessionStorage.setItem(backup,JSON.stringify([...pending]));
   else sessionStorage.removeItem(backup);
  }catch{unavailable()}
 };
 function show(record,accepted=new Set()){
  const reset=(base.epoch??0)!==(record.epoch??0);
  const v=[...record.v],changed=[];
  fields.forEach((field,i)=>{
   if(!reset&&!accepted.has(i)&&document.activeElement===field&&!pending.has(i)&&field.value!==(v[i]??'')){
    held??={index:i,from:field.value,epoch:base.epoch??0};
    v[i]=field.value;
   }
   if(pending.has(i))v[i]=pending.get(i).value;
   if(field.value!==(v[i]??'')){
    field.value=v[i]??'';
    changed.push(i);
   }
  });
  if(reset)held=undefined;
  base=record;
  render({...record,v},reset,changed);
 }
 function sync(){
  try{show(read())}catch{unavailable()}
 }
 function choose(){
  if(!pending.size||warning?.open)return;
  const {conflicts}=mergeEdits(base,pending,groups);
  if(!conflicts.length)return;
  const dialog=document.createElement('dialog');
  warning=dialog;
  dialog.className='worksheet-review';
  dialog.setAttribute('aria-label',text('核对两页的填写','Compare both tabs'));
  const heading=document.createElement('strong');
  heading.textContent=text('另一页修改或清空了记录，请选用一份。','Another tab changed or cleared these entries. Choose a version.');
  dialog.append(heading);
  const snapshot=base;
  for(const {index,local,remote} of conflicts){
   const line=document.createElement('p'),field=fields[index];
   const value=x=>field.options?[...field.options].find(o=>o.value===x)?.text||'—':x||'—';
   line.textContent=(field.closest('label')?.querySelector('span')?.textContent||'')+' · '+text('本页 ','Here ')+value(local)+text(' / 另一页 ',' / Other ')+value(remote);
   dialog.append(line);
  }
  for(const local of [true,false]){
   const button=document.createElement('button');
   button.type='button';button.textContent=local?text('保留本页','Keep this tab'):text('采用另一页','Use other tab');
   button.onclick=()=>{
    dialog.close();
    for(const {index,remote} of conflicts){
     if(local)Object.assign(pending.get(index),{from:remote,epoch:snapshot.epoch??0});
     else pending.delete(index);
    }
    held=undefined;keep();
    const accepted=new Set(conflicts.map(c=>c.index));
    run(()=>flush(accepted));
   };
   dialog.append(button);
  }
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
 }
 function flush(accepted){
  const latest=read();
  const {record,conflicts}=mergeEdits(latest,pending,groups);
  if(!conflicts.length&&pending.size){
   localStorage.setItem(key,JSON.stringify(encode(record)));
   pending.clear();keep();
  }
  const next=conflicts.length?latest:record;
  if(accepted||conflicts.length||JSON.stringify(next.v)!==JSON.stringify(fields.map(el=>el.value))||JSON.stringify(latest)!==JSON.stringify(base))show(next,accepted);
  else base=next;
  clearTimeout(timer);
  if(conflicts.length)timer=setTimeout(choose,600);
 }
 fields.forEach((el,index)=>{
  el.addEventListener('input',()=>{
   const from=held?.index===index?held:{from:base.v[index]??'',epoch:base.epoch??0};
   pending.set(index,{...pending.get(index)??from,value:el.value});
   held=undefined;keep();run(flush);
  });
  el.addEventListener('blur',()=>{
   if(held?.index===index){held=undefined;setTimeout(sync,0)}
  });
 });
 function commit(record,reset=false){
  const expected=base;
  run(()=>{
   const latest=read();
   if(pending.size&&mergeEdits(latest,pending,groups).conflicts.length){
    show(latest);choose();return;
   }
   if(pending.size&&!reset){flush();return}
   if((latest.epoch??0)!==(expected.epoch??0)||JSON.stringify(latest.v)!==JSON.stringify(record.v)&&!reset||
      reset&&JSON.stringify(latest)!==JSON.stringify(expected)){
    show(latest);
    window.alert(text('另一页已更新。核对后请重试。','Another tab updated this worksheet. Review it and retry.'));
    return;
   }
   const next=reset?{...record,epoch:(latest.epoch??0)+1}:{...latest,...record,epoch:latest.epoch??0};
   if(!reset)for(const k of ['first','submitted'])if(latest[k])next[k]=latest[k];
   localStorage.setItem(key,JSON.stringify(encode(next)));
   if(reset){
    clearTimeout(timer);held=undefined;
    pending.clear();keep();show(next);
   }else base=next;
  });
 }
 try{
  base=read();
  for(const [i,c] of JSON.parse(sessionStorage.getItem(backup)||'[]'))if(fields[i])pending.set(i,c);
 }catch{unavailable()}
 if(pending.size)run(flush);
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)sync()});
 window.addEventListener('pageshow',sync);
 // An untouched field can still show the old value while focused.
 function prepareExport(){
   let latest;
   try{latest=read()}catch{unavailable();return 'offline'}
   held=undefined;
   const {conflicts,record}=mergeEdits(latest,pending,groups);
   const all=new Set(fields.map((_,i)=>i));
   if(conflicts.length){
     show(latest,all);choose();
     return 'conflict';
   }
   show(record,all);
   return 'ready';
 }
 return {sync,commit,prepareExport,dirty:()=>pending.size>0};
}

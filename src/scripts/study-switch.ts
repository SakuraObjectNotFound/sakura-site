// Pass state once to the other language in this tab. Never put it in a link.
export function languageLink(event:MouseEvent) {
  if(event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button!==0)return;
  const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-language-switch]');
  if(link && link.origin===location.origin && (!link.target || link.target==='_self'))return link;
}

export function passStudyState(slot:string, value:unknown, acrossLanguages=true) {
  try {
    sessionStorage.setItem('study:switch:'+slot,JSON.stringify({
      time:Date.now(), zh:document.documentElement.lang.startsWith('zh')!==acrossLanguages, value,
    }));
    return true;
  }catch{return false}
}

export function takeStudyState<T>(slot:string):T|undefined {
  try {
    const key='study:switch:'+slot;
    const raw=sessionStorage.getItem(key);
    if(!raw)return;
    sessionStorage.removeItem(key);
    const item=JSON.parse(raw);
    if(item.zh===document.documentElement.lang.startsWith('zh') && Date.now()-item.time<60000)return item.value;
  }catch{ /* Browser storage is optional. */ }
}

export function allowEstimateReset(fields:HTMLInputElement[]) {
  if(fields.every(field=>field.value===field.defaultValue))return true;
  return confirm(document.documentElement.lang.startsWith('zh')
    ? '无法传递这次试算。确定使用默认样本继续？取消可留在本页。'
    : 'Your estimate cannot be transferred. Continue with the sample defaults? Cancel to stay here.');
}

export function keepEstimate(sample:string,fields:HTMLInputElement[]) {
  const previous=takeStudyState<{sample:string;values:string[]}>('cost');
  if(previous?.sample===sample && Array.isArray(previous.values) && previous.values.length===fields.length)
    fields.forEach((field,i)=>field.value=previous.values[i]);
  document.addEventListener('click',event=>{
    if(languageLink(event) && !passStudyState('cost',{sample,values:fields.map(field=>field.value)})
      && !allowEstimateReset(fields))event.preventDefault();
  });
}

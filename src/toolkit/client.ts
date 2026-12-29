import {ask,guardLinks,type Backup} from './guard';
import {loaders} from './loaders';
import type {Result,Tool,Values} from './types';
import {regionPicker} from './region';

const zh=document.documentElement.lang.startsWith('zh');
const t=(a:string,b:string)=>zh?a:b;
const root=document.querySelector<HTMLElement>('[data-local-tool]');
if(root)setup(root);

async function setup(page:HTMLElement) {
  const $=<T extends HTMLElement=HTMLElement>(q:string)=>page.querySelector<T>(q)!;
  const form=$<HTMLFormElement>('#kit-form');
  const message=$('.kit-message'),output=$('.kit-output'),blank=$('.kit-blank');
  const summary=$('#kit-summary'),downloads=$('#kit-downloads'),preview=$('#kit-preview'),table=$('#kit-table');
  const text=$<HTMLTextAreaElement>('#kit-text');
  const run=$<HTMLButtonElement>('#kit-run'),copy=$<HTMLButtonElement>('#kit-copy');
  const sample=$<HTMLButtonElement>('#kit-sample'),star=$<HTMLButtonElement>('#kit-star');
  const id=page.dataset.localTool!;
  let current=0;
  let copied='';
  const urls:string[]=[];
  function say(s:string,error=false){message.textContent=s;message.classList.toggle('error',error)}
  const error=(e:unknown)=>say(e instanceof Error?e.message:t('处理失败，请检查输入。','Unable to process this input.'),true);
  function busy(state:boolean){
    run.disabled=state;sample.disabled=state;
    form.setAttribute('aria-busy',String(state));
  }
  function reset(){
    current++;
    for(const url of urls)URL.revokeObjectURL(url);
    urls.length=0;
    for(const section of [downloads,preview,table,summary])section.replaceChildren();
    copied='';text.value='';
    text.hidden=copy.hidden=output.hidden=true;
    blank.hidden=false;
    say('');busy(false);
  }
  const key='sakura-toolbox-favorites';
  function favorites():Set<string>{
    try{const data=JSON.parse(localStorage.getItem(key)??'[]');if(Array.isArray(data))return new Set(data.filter(x=>typeof x==='string'))}catch{}
    return new Set();
  }
  function refresh(){
    const active=favorites().has(id);
    star.setAttribute('aria-pressed',String(active));
    star.querySelector('span')!.textContent=active?t('已收藏','Saved'):t('收藏','Save');
  }
  star.disabled=false;
  star.onclick=()=>{
    const f=favorites(); if(f.has(id))f.delete(id);else f.add(id);
    try{localStorage.setItem(key,JSON.stringify([...f]));refresh()}
    catch{say(t('浏览器不允许保存收藏。','This browser blocked saving favorites.'),true)}
  };
  refresh();
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',refresh);
  const ctrl=(k:string)=>$<HTMLInputElement>('#k-'+k);
  const dirty=()=>form.dataset.edited==='true';
  const backups=()=>{
    const files:Backup[]=[];
    for(const el of form.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>('textarea,input[type=text]')){
      if(el.value)files.push({name:el.id+'.txt',text:el.value,label:el.labels?.[0]?.firstChild?.textContent||el.id});
    }
    if(!files.length) {
      const values=[...form.querySelectorAll<HTMLInputElement>('input:not([type=file]),select')]
        .map(el=>el.id+' = '+(el.type==='checkbox'?el.checked:el.value));
      if(values.length)files.push({name:id+'-settings.txt',text:values.join('\n'),label:t('输入参数','Input settings')});
    }
    const links=[...downloads.querySelectorAll<HTMLAnchorElement>('a[download]')];
    files.push(...links);
    if(!links.length&&copied)files.push({name:id+'-result.txt',text:copied,label:t('下载结果','Download result')});
    return files;
  };
  guardLinks(dirty,backups);
  form.addEventListener('input',()=>form.dataset.edited='true');
  let tool:Tool;
  busy(true);
  const module=await loaders[page.dataset.group!]().catch(()=>null);
  const matched=module?.tools(zh).find(item=>item.id===id);
  if(!matched||!module){say(t('工具加载失败，请刷新重试。','Cannot load the tool. Please reload.'),true);return}
  tool=matched;
  const region=module.previewImage&&page.querySelector('#kit-region')?regionPicker(form,module.previewImage,zh):null;
  const accepted=new WeakMap<HTMLInputElement,File[]>();
  function fileInfo(input:HTMLInputElement){
    accepted.set(input,[...(input.files??[])]);
    const list=input.parentElement!.querySelector('[data-files]')!;
    list.replaceChildren();
    for(const file of [...(input.files??[])].slice(0,10)){
      const li=document.createElement('li');
      li.textContent=file.name+' · '+Math.ceil(file.size/1024)+' KB';list.append(li);
    }
  }
  async function setFiles(input:HTMLInputElement,files:File[],useDefaults=false){
    if(!input.multiple&&files.length>1)throw Error(t('请选择一个文件。','Choose a single file.'));
    const data=new DataTransfer();
    for(const f of files)data.items.add(f);
    input.files=data.files;
    fileInfo(input);
    await region?.load(files,useDefaults);
  }
  function read():Values{
    const data:Values={};
    for(const f of tool.fields){
      const el=ctrl(f.key);
      if(f.type==='file')data[f.key]=[...(el.files??[])];
      else if(f.type==='checkbox')data[f.key]=el.checked;
      else if(f.type==='number'||f.type==='range')data[f.key]=el.value===''&&f.optional?undefined:el.valueAsNumber;
      else {
        if(f.type==='textarea'&&el.value.length>(f.maxLength??200000))throw Error(t('输入过长。','Input is too long.'));
        data[f.key]=el.value;
      }
    }
    return data;
  }
  function clear(){
    form.reset();
    form.querySelectorAll<HTMLInputElement>('input[type=file]').forEach(el=>{el.value='';fileInfo(el)});
    form.querySelectorAll<HTMLTextAreaElement>('textarea').forEach(el=>{el.value=el.defaultValue});
    region?.clear();
    reset();
  }
  form.addEventListener('input',event=>{
    const field=event.target as HTMLInputElement;
    if(field.type==='file')return;
    reset();region?.paint();
  });
  for(const button of form.querySelectorAll<HTMLButtonElement>('[data-import]')){
    button.onclick=()=>{
      const dest=$<HTMLTextAreaElement>('#'+button.dataset.import);
      const picker=document.createElement('input');
      picker.type='file';
      picker.accept='.txt,.csv,.tsv,.srt,.vtt,.json,.xml,.md,.yaml,.yml,.env,.log,text/*';
      picker.onchange=async()=>{
        const file=picker.files?.[0];if(!file)return;
        const ticket=current;
        try{
          const limit=dest.maxLength;
          if(file.size>limit*4)throw Error(t('文件过大。','File too large.'));
          const s=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
          if(ticket!==current)return;
          if(s.length>limit||s.includes('\0'))throw Error(t('请选择较小的 UTF-8 文本文件。','Choose a smaller UTF-8 text file.'));
          const replace=()=>{
            if(ticket!==current)return;
            reset();dest.value=s;form.dataset.edited='true';dest.focus();
          };
          if(dest.value||!output.hidden)ask(t('确认替换','Replace input'),backups(),replace);
          else replace();
        }catch{if(ticket===current)say(t('请选择 UTF-8 文本，最多 ','Use UTF-8 text with at most ')+dest.maxLength+t(' 个字符。',' characters.'),true)}
      };
      picker.click();
    };
  }
  const initialSelections: Array<()=>Promise<void>>=[];
  for(const box of form.querySelectorAll<HTMLElement>('[data-drop]')){
    const el=box.querySelector('input')!;
    let selection=0;
    async function replace(files:File[]){
      if(!files.length)return;
      const attempt=++selection,version=current;
      const validate=module?.validateImages&&el.accept.includes('image/')?module.validateImages:null;
      try{
        if(!el.multiple&&files.length>1)throw Error(t('请选择一个文件。','Choose a single file.'));
        if(validate){
          // The native picker updates files before change fires. Keep old files active until decoding succeeds.
          const oldFiles=new DataTransfer();
          for(const old of accepted.get(el)??[])oldFiles.items.add(old);
          el.files=oldFiles.files;
          busy(true);
          await validate(files,zh);
        }
        if(attempt!==selection||version!==current)return;
        reset();
        await setFiles(el,files,true);
      }catch(e){
        if(attempt===selection&&version===current)error(e);
      }finally{if(attempt===selection&&version===current)busy(false)}
    }
    el.onchange=()=>void replace([...(el.files??[])]);
    // The native picker works while the tool module is still downloading.
    if(el.files?.length){
      form.dataset.edited='true';
      initialSelections.push(()=>replace([...(el.files??[])]));
    }
    box.ondragover=e=>{e.preventDefault();box.classList.add('over')};
    box.ondragleave=()=>box.classList.remove('over');
    box.ondrop=e=>{
      e.preventDefault();box.classList.remove('over');
      form.dataset.edited='true';
      void replace([...(e.dataTransfer?.files??[])]);
    };
  }
  function save(name:string,blob:Blob){
    const a=document.createElement('a'),url=URL.createObjectURL(blob);
    urls.push(url);a.href=url;a.download=name;a.textContent='↓ '+name;
    downloads.append(a);
    if(['image/png','image/jpeg','image/webp'].includes(blob.type)){
      const img=document.createElement('img');img.alt=name;img.src=url;preview.append(img);
    }else if(blob.type.startsWith('audio/')){
      const audio=document.createElement('audio');audio.controls=true;audio.src=url;preview.append(audio);
    }
  }
  async function copyValue(value:string){
    try{await navigator.clipboard.writeText(value);say(t('已复制到剪贴板。','Copied to clipboard.'))}
    catch{text.hidden=false;text.value=value;text.select();say(t('请手动复制已选内容。','Copy the selected text manually.'))}
  }
  copy.onclick=()=>copyValue(copied);
  function render(result:Result){
    summary.textContent=result.summary||t('处理完成','Done');
    for(const {name,blob} of result.files??[])save(name,blob);
    if(result.preview){
      const box=document.createElement('div'),p=result.preview;
      box.className='kit-css '+p.kind;
      if(p.kind==='gradient')box.style.backgroundImage='linear-gradient('+p.angle+'deg,'+p.colors.join(',')+')';
      if(p.kind==='shadow'){
        const tile=document.createElement('span');
        tile.style.boxShadow=(p.inset?'inset ':'')+[p.x,p.y,p.blur,p.spread].map(v=>v+'px').join(' ')+' '+p.color+Math.round(p.alpha*255).toString(16).padStart(2,'0');
        box.append(tile);
      }
      if(p.kind==='contrast'){
        box.style.color=p.fg;box.style.backgroundColor=p.bg;box.textContent=t('示例文字 Aa 123','Sample text Aa 123');
      }
      preview.append(box);
    }
    if(result.colors?.length){
      const colors=document.createElement('div');colors.className='kit-colors';
      for(const swatch of result.colors){
        const button=document.createElement('button'),tile=document.createElement('span');
        tile.style.backgroundColor=swatch;button.append(tile,swatch);button.onclick=()=>copyValue(swatch);
        button.title=t('复制色值','Copy color');colors.append(button);
      }
      preview.append(colors);
    }
    if(result.table){
      const {headers,rows}=result.table;
      const grid=document.createElement('table');
      const tr=grid.createTHead().insertRow();
      for(const value of headers){
        const th=document.createElement('th');th.scope='col';th.textContent=value;tr.append(th);
      }
      const body=grid.createTBody();
      for(const row of rows.slice(0,300)){
        const line=body.insertRow();
        for(const value of row)line.insertCell().textContent=String(value);
      }
      table.append(grid);
      if(rows.length>300)table.append(t('预览前 300 行，复制可获取完整结果。','Preview limited to 300 rows. Copy for all results.'));
      copied=[headers,...rows].map(row=>row.join('\t')).join('\n');
    }
    if(result.text!==undefined){
      copied=result.text;
      text.value=copied;text.hidden=false;
      text.rows=Math.min(18,Math.max(3,copied.split('\n',18).length+1));
    }
    if(result.name&&result.text!==undefined)save(result.name,new Blob([result.text],{type:'text/plain;charset=utf-8'}));
    if(!result.name&&result.table&&!result.files?.length)save(id+'.txt',new Blob([copied],{type:'text/plain;charset=utf-8'}));
    copy.hidden=!copied;
    blank.hidden=true;
    output.hidden=false;
    if(window.innerWidth<821)summary.focus({preventScroll:true});
    if(window.innerWidth<821)output.scrollIntoView({block:'start'});
  }
  async function execute(){
    if(!form.reportValidity())return;
    reset();busy(true);
    const ticket=current;
    say(t('正在本机处理…','Processing locally…'));
    try{
      const result=await tool.run(read());
      if(ticket!==current)return;
      render(result);say(t('已完成。','Done.'));
    }catch(e){if(ticket===current)error(e)}
    finally{if(ticket===current)busy(false)}
  }
  form.onsubmit=e=>{e.preventDefault();if(!run.disabled)void execute()};
  sample.onclick=async()=>{
    const changed=tool.fields.some(f=>{
      const e=ctrl(f.key);
      return f.type==='file'?e.files?.length:f.type==='checkbox'?e.checked!==e.defaultChecked:e.value!==String(f.value??'');
    });
    if(changed&&form.dataset.edited==='true'&&!window.confirm(t('用示例替换当前输入？','Replace the current input with a sample?')))return;
    clear();busy(true);
    const ticket=current;
    try{
      const values=typeof tool.sample==='function'?await tool.sample():tool.sample;
      if(ticket!==current)return;
      for(const f of tool.fields){
        const value=values[f.key];if(value===undefined)continue;
        const el=ctrl(f.key);
        if(f.type==='file')await setFiles(el,value);
        else if(f.type==='checkbox')el.checked=Boolean(value);
        else el.value=String(value);
        if(ticket!==current)return;
      }
      region?.paint();
      form.dataset.edited='';
      await execute();
    }catch(e){if(ticket===current)error(e)}
    finally{if(ticket===current)busy(false)}
  };
  $('#kit-clear').onclick=()=>{
    const discard=()=>{clear();form.dataset.edited='';ctrl(tool.fields[0].key).focus()};
    if(dirty())ask(t('确认清空','Clear tool'),backups(),discard);
    else discard();
  };
  say('');
  $<HTMLButtonElement>('#kit-clear').disabled=false;
  busy(false);
  for(const select of initialSelections)await select();
}

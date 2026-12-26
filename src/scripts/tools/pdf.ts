import { tr, UserError } from './input';
import type { Actions } from './workbench';

type Source = {file:File; count:number; range:string; rotation:number};
type Output = {file:Blob; count:number};

function pages(entry:Source) {
  const text = entry.range.trim() || '1-'+entry.count;
  const taken = new Set<number>();
  return text.split(/[,，]/).map(part=>{
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part.trim());
    const from = Number(match?.[1]), to = Number(match?.[2] ?? from);
    if (!match || from<1 || to>entry.count || from>to)
      throw new UserError(entry.file.name+tr(' · 页码无效，可用范围 1–',' · Invalid page range. Choose pages 1–')+entry.count);
    const result:number[] = [];
    for (let number=from;number<=to;number++) {
      if (taken.has(number)) throw new UserError(tr('页码重复，请检查每份文件的选页范围。','A page is repeated. Check the ranges for each file.'));
      taken.add(number);
      result.push(number-1);
    }
    return result;
  });
}

export function pdfTools(ui:Actions) {
  const drop = document.getElementById('wb-drop')!;
  const files = document.getElementById('wb-files')!;
  const picker = document.getElementById('wb-pdf') as HTMLInputElement;
  let entries:Source[] = [];
  let worker:Worker | undefined;
  let timer:number | undefined;
  function stop() {
    clearTimeout(timer);
    worker?.terminate();
    worker = undefined;
    ui.busy(false);
  }
  const errors:Record<string,string> = {
    encrypted:tr('无法处理加密 PDF。请使用未加密的副本。','Encrypted PDFs are unsupported. Choose an unencrypted copy.'),
    pages:tr('文件总页数不能超过 300 页。','Use up to 300 pages in total.'),
    size:tr('输出超过 60 MB，请分批处理。','Output exceeds 60 MB. Process fewer pages at a time.'),
    invalid:tr('无法读取 PDF。请确认文件完整且未加密。','Could not read the PDF. Check for damaged or encrypted files.'),
    worker:tr('处理未完成。请刷新页面或尝试较小的文件。','Processing stopped. Reload or try a smaller file.'),
  };
  function request(data:object,onResult:(result:{file:File;counts:number[];outputs:Output[]})=>void) {
    ui.reset();
    ui.busy(true);
    ui.say(tr('正在本机处理…','Working locally…'));
    const fail = (code:string) => { stop(); ui.say(errors[code],true); };
    try {
      worker = new Worker(new URL('./pdf-worker.ts',import.meta.url),{type:'module'});
      timer = window.setTimeout(()=>fail('worker'),30000);
      worker.onerror = () => fail('worker');
      worker.onmessage = ({data})=>{
        if (data.error) { fail(data.error); return; }
        stop();
        onResult(data);
      };
      worker.postMessage(data);
    } catch { fail('worker'); }
  }
  function renderFiles() {
    files.replaceChildren();
    for (const [i,entry] of entries.entries()) {
      const row = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = (i+1)+'. '+entry.file.name+' · '+entry.count+tr(' 页',entry.count===1?' page':' pages');
      const input = document.createElement('input');
      input.value = entry.range;
      input.placeholder = tr('全部页','All pages');
      input.maxLength = 1500;
      input.autocomplete = 'off';
      input.setAttribute('aria-label',entry.file.name+tr(' 选取页码',' page range'));
      input.oninput = () => {entry.range=input.value;ui.reset();};
      const rotation = document.createElement('select');
      rotation.setAttribute('aria-label',entry.file.name+tr(' 顺时针旋转',' clockwise rotation'));
      for (const angle of [0,90,180,270]) rotation.add(new Option(tr('旋转 ','Rotate ')+angle+'°',String(angle)));
      rotation.value = String(entry.rotation);
      rotation.onchange = () => {entry.rotation=Number(rotation.value);ui.reset();};
      const buttons = document.createElement('div');
      for (const [step,text] of [[-1,tr('上移','Up')],[1,tr('下移','Down')],[0,tr('移除','Remove')]] as const) {
        const button = document.createElement('button');
        button.type='button';
        button.textContent=text;
        button.disabled = i+step<0 || i+step>=entries.length;
        button.setAttribute('aria-label',text+' '+entry.file.name);
        button.onclick=()=>{
          entries.splice(i,1);
          if (step) entries.splice(i+step,0,entry);
          ui.reset();
          renderFiles();
          (files.querySelectorAll('li input')[Math.min(i+step,entries.length-1)] as HTMLInputElement | undefined)?.focus();
        };
        buttons.append(button);
      }
      row.append(title,input,rotation,buttons);
      files.append(row);
    }
  }
  function add(selected:File[]) {
    if (worker || !selected.length) return;
    ui.reset();
    const all = [...entries.map(e=>e.file),...selected];
    if (all.length>8 || all.reduce((sum,f)=>sum+f.size,0)>30_000_000) {
      ui.say(tr('最多 8 个文件，总大小不超过 30 MB。','Select up to 8 files and 30 MB in total.'),true); return;
    }
    if (selected.some(f=>!f.size || !/\.pdf$/i.test(f.name))) {
      ui.say(tr('请添加非空的 PDF 文件。','Select nonempty PDF files.'),true); return;
    }
    request({mode:'inspect',sources:selected.map(file=>({file}))},({counts})=>{
      const total = [...entries.map(e=>e.count),...counts].reduce((sum,n)=>sum+n,0);
      if (total>300) {ui.say(errors.pages,true);return;}
      entries.push(...selected.map((file,i)=>({file,count:counts[i],rotation:0,range:''})));
      renderFiles();
      ui.say(tr('已添加，共 '+total+' 页。','Files ready · '+total+' pages.'));
    });
  }
  picker.onchange=()=>{add(Array.from(picker.files??[]));picker.value='';};
  drop.ondragover=e=>{e.preventDefault();drop.classList.add('over');};
  drop.ondragleave=()=>drop.classList.remove('over');
  drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');add(Array.from(e.dataTransfer?.files??[]));};
  return {
    clear() { stop(); entries=[];renderFiles(); },
    sample() { request({mode:'sample'},({file})=>add([file])); },
    run(mode:string) {
      if (!entries.length) throw new UserError(tr('先选择 PDF，或使用三页示例。','Add a PDF or try the three-page sample.'));
      const sources = entries.map(entry=>({file:entry.file,ranges:pages(entry),rotation:entry.rotation}));
      const total = sources.reduce((n,s)=>n+(mode==='pages'?s.ranges.flat().length:s.ranges.length),0);
      if (mode!=='merge' && total>20) throw new UserError(tr('拆分结果超过 20 份，请缩小页码范围。','Limit the page range to get up to 20 outputs.'));
      request({mode,sources},({outputs})=>{
        for (const [i,{file,count}] of outputs.entries()) {
          const name = outputs.length===1?'result.pdf':'part-'+String(i+1).padStart(2,'0')+'.pdf';
          ui.link(file,name,tr('下载 ','Download ')+name+' · '+count+tr(' 页',count===1?' page':' pages'));
        }
        ui.say(tr('已生成 '+outputs.length+' 份 PDF。','Created '+outputs.length+(outputs.length===1?' PDF.':' PDFs.')));
      });
    },
  };
}

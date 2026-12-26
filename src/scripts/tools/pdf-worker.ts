import { PDFDocument, degrees, EncryptedPDFError, StandardFonts } from 'pdf-lib';

type Source = { file:File; ranges:number[][]; rotation:number };
type Job = { mode:'inspect'|'sample'|'merge'|'split'|'pages'; sources:Source[] };
const limit = 300;
async function open(file:File) {
  const doc = await PDFDocument.load(await file.arrayBuffer(),{updateMetadata:false});
  if (!doc.getPageCount()) throw new Error('empty');
  return doc;
}

async function sample() {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (const no of [1,2,3]) {
    const page = doc.addPage([420,594]);
    page.drawText('Toolbox  /  Sample PDF',{x:36,y:525,font,size:16});
    page.drawText('Page '+no,{x:36,y:380,font,size:54});
    page.drawText('1     2     3',{x:36,y:46,font,size:18});
  }
  const bytes = await doc.save();
  return new File([bytes.buffer as ArrayBuffer],'sample.pdf',{type:'application/pdf'});
}

self.onmessage = async ({data}:{data:Job}) => {
  try {
    if (data.mode==='sample') {
      self.postMessage({file:await sample()});
      return;
    }
    const docs:PDFDocument[] = [];
    const counts:number[] = [];
    for (const entry of data.sources) {
      const pdf = await open(entry.file);
      docs.push(pdf);
      counts.push(pdf.getPageCount());
      if (counts.reduce((sum,n)=>sum+n,0)>limit) { self.postMessage({error:'pages'}); return; }
    }
    if (data.mode==='inspect') {
      self.postMessage({counts});
      return;
    }
    const outputs:{file:Blob; count:number}[] = [];
    let total = 0;
    async function save(out:PDFDocument) {
      const bytes = await out.save();
      total += bytes.byteLength;
      if (total>60_000_000) throw new RangeError('output');
      outputs.push({file:new Blob([bytes.buffer as ArrayBuffer],{type:'application/pdf'}),count:out.getPageCount()});
    }
    const merged = data.mode==='merge' ? await PDFDocument.create() : undefined;
    for (const [i,doc] of docs.entries()) {
      const {ranges,rotation} = data.sources[i];
      const groups = data.mode==='merge' ? [ranges.flat()] :
        data.mode==='pages' ? ranges.flat().map(page=>[page]) : ranges;
      for (const indices of groups) {
        const out = merged ?? await PDFDocument.create();
        for (const page of await out.copyPages(doc,indices)) {
          if (rotation) page.setRotation(degrees((page.getRotation().angle + rotation) % 360));
          out.addPage(page);
        }
        if (!merged) await save(out);
      }
    }
    if (merged) await save(merged);
    self.postMessage({outputs});
  } catch (error) {
    const code = error instanceof EncryptedPDFError ? 'encrypted' :
      error instanceof RangeError && error.message==='output' ? 'size' : 'invalid';
    self.postMessage({error:code});
  }
};

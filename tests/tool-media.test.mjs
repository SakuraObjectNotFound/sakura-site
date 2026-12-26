import assert from 'node:assert/strict';
import test from 'node:test';
import { PDFDocument, degrees } from 'pdf-lib';
import { tools, previewImage } from '../src/toolkit/media.mjs';

const catalog = tools(false);
const get = id => catalog.find(item => item.id === id);
const run = (tool,values) => tool.run({...Object.fromEntries(tool.fields.map(field=>[field.key,field.value])),...values});
const file = (data,type='image/png') => new File([data],'photo.png',{type});

test('Media utilities have matching bilingual IDs, inputs, labels and actions',()=>{
  const cn=tools(true);
  assert.equal(catalog.length,12);
  assert.equal(new Set(catalog.map(tool=>tool.id)).size,12);
  catalog.forEach((item,i)=>{
    assert.equal(item.id,cn[i].id);
    assert.notEqual(item.title,cn[i].title);
    assert.notEqual(item.action,cn[i].action);
    assert.deepEqual(item.fields.map(f=>[f.key,f.type,f.value]),cn[i].fields.map(f=>[f.key,f.type,f.value]));
    assert.equal(new Set(item.fields.map(f=>f.key)).size,item.fields.length);
    assert.equal(typeof item.sample,'function');
    assert.equal(typeof item.run,'function');
  });
});

test('Raster inputs are bounded and verified before invoking a browser decoder',async()=>{
  const svg=file('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"/>');
  await assert.rejects(previewImage([svg],false),/still PNG/);
  await assert.rejects(previewImage([],true),/非空/);
  await assert.rejects(run(get('image-join'),{file:Array(9).fill(svg)}),/1–8/);
  await assert.rejects(run(get('images-pdf'),{file:[svg,svg],order:'1,1'}),/file number/);
  const oversized=new DataView(new ArrayBuffer(24));
  oversized.setUint32(0,0x89504e47);
  oversized.setUint32(4,0x0d0a1a0a);
  oversized.setUint32(8,13);
  oversized.setUint32(12,0x49484452);
  oversized.setUint32(16,4096);
  oversized.setUint32(20,4096);
  await assert.rejects(previewImage([file(oversized)],false),/16 megapixels/);
  const data=get('image-data-url');
  await assert.rejects(run(data,{mode:'decode',data:'data:image/svg+xml;base64,PHN2Zz4='}),/complete PNG/);
  await assert.rejects(run(data,{mode:'decode',data:'data:image/png;base64,'+btoa(await svg.text())}),/still PNG/);
});

test('WAV slicing preserves frame alignment and rate and rejects invalid time spans',async()=>{
  const wav=get('wav-trim');
  const sample=await wav.sample();
  const result=await run(wav,sample);
  const output=result.files[0].blob;
  assert.equal(output.type,'audio/wav');
  const data=new DataView(await output.arrayBuffer());
  assert.equal(data.getUint32(24,true),16000);
  assert.equal(data.getUint16(22,true),1);
  assert.equal(data.getUint16(34,true),16);
  assert.equal(data.getUint32(40,true),32000);
  assert.equal(output.size,32044);
  assert.deepEqual(new Uint8Array(data.buffer,44),new Uint8Array(await sample.file[0].arrayBuffer(),44+16000,32000));
  await assert.rejects(run(wav,{...sample,start:1.5,end:1}),/interval/);
  await assert.rejects(run(wav,{...sample,end:3}),/interval/);
  await assert.rejects(run(wav,{file:[file('not a wav')]}),/PCM WAV/);
  const stereo=await sample.file[0].arrayBuffer();
  const source=new DataView(stereo);
  source.setUint16(22,2,true);
  source.setUint32(28,64000,true);
  source.setUint16(32,4,true);
  const tail=await run(wav,{file:[file(stereo,'audio/wav')],start:.75,end:0});
  assert.equal(tail.files[0].blob.size,16044);
});

test('Page labels skip the cover, preserve rotated page geometry and validate start page',async()=>{
  const numbers=get('pdf-numbers');
  const pdf=await PDFDocument.create();
  for(const angle of [0,90,180,270,0]) {
    const page=pdf.addPage([420,580]);
    page.setRotation(degrees(angle));
    page.setCropBox(8,9,390,530);
  }
  const input={file:[file(await pdf.save(),'application/pdf')],page:2,start:7,style:'total'};
  const result=await run(numbers,input);
  const output=await PDFDocument.load(await result.files[0].blob.arrayBuffer());
  assert.equal(output.getPageCount(),5);
  output.getPages().forEach((page,i)=>{
    assert.equal(page.getRotation().angle,pdf.getPage(i).getRotation().angle);
    assert.deepEqual(page.getCropBox(),pdf.getPage(i).getCropBox());
    assert.equal(Boolean(page.node.Contents()),i>0);
  });
  await assert.rejects(run(numbers,{...input,page:6}),/integer/);
  await assert.rejects(run(numbers,{file:[file('not a PDF')]}),/unencrypted PDF/);
});

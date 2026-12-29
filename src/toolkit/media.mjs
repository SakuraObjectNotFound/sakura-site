// CPU, byte and pixel limits are checked before raster decoding or canvas allocation.
const PHOTO = 'image/png,image/jpeg,image/webp';
const IMAGE_BYTES = 12_000_000;
const PIXELS = 16_000_000;
const SIDE = 8192;
const OUTPUT_BYTES = 36_000_000;
const INVALID = ['仅支持完整的静态 PNG、JPEG 或 WebP 图片。','Choose a complete, still PNG, JPEG or WebP image.'];
const SIZE = ['图片或输出过大。最长边 8192 像素，最多 1600 万像素。','Image or output too large. Maximum side 8,192 px and 16 megapixels.'];
const LARGE = ['结果超过 36 MB，请减少文件或降低尺寸。','Output exceeds 36 MB. Use fewer files or smaller dimensions.'];
const lang = zh => (cn,en) => zh ? cn : en;
function check(valid,t,cn,en) {
  if (!valid) throw new Error(t(cn,en));
}
function number(value,min,max,t,integer=true) {
  check(value!=='' && value!=null && Number.isFinite(+value) && +value>=min && +value<=max && (!integer || Number.isInteger(+value)),t,
    '请输入 '+min+' 至 '+max+' 范围内的'+(integer?'整数。':'数字。'),
    'Enter '+(integer?'an integer':'a number')+' from '+min+' to '+max+'.');
  return +value;
}
function color(value,t) {
  check(/^#[0-9a-f]{6}$/i.test(value),t,'请选择有效的颜色。','Choose a valid color.');
  return value;
}
function oneFile(files,limit,t) {
  check(files?.length===1 && files[0] instanceof Blob && files[0].size>0,t,'请选择一个非空文件。','Choose one nonempty file.');
  check(files[0].size<=limit,t,'文件不能超过 '+limit/1e6+' MB。','File size must not exceed '+limit/1e6+' MB.');
  return files[0];
}
const ascii = (view,i) => String.fromCharCode(...new Uint8Array(view.buffer,view.byteOffset+i,4));
function dimensions(width,height,t) {
  check(Number.isInteger(width) && Number.isInteger(height) && width>0 && height>0 &&
    width<=SIDE && height<=SIDE && width*height<=PIXELS,t,...SIZE);
}
// Read actual codec dimensions (including the frame inside an extended WebP).
// Never trust a MIME string or let SVG/XML reach a browser image decoder.
function inspectRaster(view,t) {
  const length=view.byteLength;
  check(length>=24,t,...INVALID);
  if (view.getUint32(0)===0x89504e47 && view.getUint32(4)===0x0d0a1a0a && ascii(view,12)==='IHDR') {
    const width=view.getUint32(16),height=view.getUint32(20);
    dimensions(width,height,t);
    check(view.getUint32(8)===13,t,...INVALID);
    for (let i=8,n=0;i+12<=length && n<8192;n++) {
      const tag=ascii(view,i+4),len=view.getUint32(i);
      check(i+12+len<=length && tag!=='acTL' && tag!=='fcTL' && (tag!=='IHDR'||i===8),t,...INVALID);
      if (tag==='IEND') return {width,height,type:'image/png'};
      i+=12+len;
    }
  } else if (view.getUint16(0)===0xffd8) {
    for (let i=2,n=0;i+4<=length && n<8192;n++) {
      check(view.getUint8(i++)===0xff,t,...INVALID);
      while (i<length && view.getUint8(i)===0xff) i++;
      check(i+3<=length,t,...INVALID);
      const marker=view.getUint8(i++),len=view.getUint16(i);
      check(len>=2 && i+len<=length && marker!==0xda && marker!==0xd9,t,...INVALID);
      if (marker>=0xc0 && marker<=0xc3 && len>=8) {
        const height=view.getUint16(i+3),width=view.getUint16(i+5);
        dimensions(width,height,t);
        return {width,height,type:'image/jpeg'};
      }
      i+=len;
    }
  } else if (ascii(view,0)==='RIFF' && ascii(view,8)==='WEBP') {
    check(view.getUint32(4,true)+8===length,t,...INVALID);
    let result;
    for (let i=12,n=0;i+8<=length && n<8192;n++) {
      const tag=ascii(view,i),len=view.getUint32(i+4,true),j=i+8;
      check(j+len<=length && tag!=='ANIM' && tag!=='ANMF',t,...INVALID);
      if (tag==='VP8X') {
        check(len===10 && !(view.getUint8(j)&2),t,...INVALID);
        const u24=k=>view.getUint16(k,true)+(view.getUint8(k+2)<<16);
        dimensions(1+u24(j+4),1+u24(j+7),t);
      } else if (tag==='VP8L' || tag==='VP8 ') {
        check(!result && len>=(tag==='VP8L'?5:10),t,...INVALID);
        let width,height;
        if (tag==='VP8L') {
          check(view.getUint8(j)===0x2f,t,...INVALID);
          const packed=view.getUint32(j+1,true);
          width=1+(packed&0x3fff);height=1+((packed>>>14)&0x3fff);
        } else {
          check(view.getUint16(j+3)===0x9d01 && view.getUint8(j+5)===0x2a,t,...INVALID);
          width=view.getUint16(j+6,true)&0x3fff;height=view.getUint16(j+8,true)&0x3fff;
        }
        dimensions(width,height,t);
        result={width,height,type:'image/webp'};
      }
      i=j+len+(len&1);
    }
    if (result) return result;
  }
  throw new Error(t(...INVALID));
}
async function photo(file,t) {
  oneFile([file],IMAGE_BYTES,t);
  const info=inspectRaster(new DataView(await file.arrayBuffer()),t);
  return {...info,blob:file.slice(0,file.size,info.type)};
}
async function decoded(image,t,fn) {
  let bitmap;
  try {
    bitmap=await createImageBitmap(image.blob,{imageOrientation:'from-image'});
  } catch {
    throw new Error(t(...INVALID));
  }
  try {
    dimensions(bitmap.width,bitmap.height,t);
    check(bitmap.width*bitmap.height===image.width*image.height,t,...INVALID);
    return await fn(bitmap);
  } finally { bitmap.close(); }
}
function surface(w,h,t,background) {
  dimensions(w,h,t);
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  check(ctx,t,'无法创建画布，请使用更小的图片。','Canvas unavailable. Try smaller images.');
  if (background) {ctx.fillStyle=color(background,t);ctx.fillRect(0,0,w,h);}
  return ctx;
}
function release(ctx) { ctx.canvas.width=ctx.canvas.height=1; }
async function encode(ctx,t,mime='image/png',quality) {
  const blob=await new Promise(resolve=>ctx.canvas.toBlob(resolve,mime,quality));
  check(blob && blob.size>0 && blob.type===mime,t,'浏览器未能生成图片。','The browser could not encode this image.');
  check(blob.size<=OUTPUT_BYTES,t,...LARGE);
  return blob;
}
async function finish(ctx,t,name,summary) {
  const {width,height}=ctx.canvas;
  try {
    const blob=await encode(ctx,t);
    return {files:[{name:name+'.png',blob}],summary:width+' × '+height+' px'+(summary?' · '+summary:'')};
  } finally {release(ctx);}
}
async function edit(files,t,fn) {
  const input=await photo(oneFile(files,IMAGE_BYTES,t),t);
  return decoded(input,t,fn);
}
export async function validateImages(files,zh) {
  const t=lang(zh);
  check(files.length>=1&&files.length<=8&&files.reduce((sum,f)=>sum+f.size,0)<=30_000_000,t,
    '请选择 1–8 张图片，合计不超过 30 MB。','Choose 1–8 images up to 30 MB total.');
  let pixels=0;
  for(const file of files) {
    await edit([file],t,bitmap=>{pixels+=bitmap.width*bitmap.height;});
    check(pixels<=32_000_000,t,'总像素超出 3200 万。','Use up to 32 MP in total.');
  }
}
export async function previewImage(files,zh) {
  const t=lang(zh);
  return edit(files,t,async image=>{
    const {width,height}=image;
    const ctx=surface(width,height,t);
    try {
      ctx.drawImage(image,0,0);
      return {width,height,blob:await encode(ctx,t)};
    } finally {release(ctx);}
  });
}
async function photos(v,t) {
  const files=v.file;
  check(files?.length>=1 && files.length<=8 && files.reduce((sum,f)=>sum+f.size,0)<=30_000_000,t,
    '请选择 1–8 张图片，合计不超过 30 MB。','Choose 1–8 images up to 30 MB total.');
  const order=v.order?.trim()?v.order.trim().split(/[,，]/).map(item=>Number(item.trim())):Array.from(files,(_,i)=>i+1);
  check(order.length===files.length && new Set(order).size===order.length &&
    order.every(n=>Number.isInteger(n)&&n>=1&&n<=files.length),t,
    '每个文件编号都要出现一次，从 1 开始，用逗号分隔。','Include each file number once, starting at 1, separated by commas.');
  const results=[];
  let pixels=0;
  for (const n of order) {
    const image=await photo(files[n-1],t);
    pixels+=image.width*image.height;
    check(pixels<=32_000_000,t,'总像素超过 3200 万，请分批处理。','Total exceeds 32 megapixels. Use smaller batches.');
    results.push(image);
  }
  return results;
}

function rect(v,w,h,t) {
  const x=number(v.x,0,w-1,t),y=number(v.y,0,h-1,t);
  const width=number(v.width,1,w,t),height=number(v.height,1,h,t);
  check(x+width<=w && y+height<=h,t,'选区超出 '+w+' × '+h+' 像素的图片。','The region extends beyond the '+w+' × '+h+' px image.');
  return [x,y,width,height];
}
function crop(image,v,t) {
  const [x,y,w,h]=rect(v,image.width,image.height,t);
  const ctx=surface(w,h,t);
  ctx.drawImage(image,x,y,w,h,0,0,w,h);
  return finish(ctx,t,'crop');
}
function redact(image,v,t) {
  const {width:w,height:h}=image;
  const extras=(v.extra||'').trim().split(/\r?\n/).filter(Boolean);
  check(extras.length<=9,t,'每次最多遮挡 10 个区域。','Redact up to 10 regions per image.');
  const boxes=[rect(v,w,h,t),...extras.map(line=>{
    const items=line.split(/[,，]/);
    check(items.length===4 && items.every(i=>/^\s*\d+\s*$/.test(i)),t,
      '附加区域每行填写 x,y,宽,高。','Use one x,y,width,height region per line.');
    const [x,y,width,height]=items;
    return rect({x,y,width,height},w,h,t);
  })];
  const ctx=surface(w,h,t);
  ctx.drawImage(image,0,0);
  for (const [x,y,width,height] of boxes) {
    if (v.mode==='pixel') {
      const block=number(v.block,4,100,t);
      const small=surface(Math.ceil(width/block),Math.ceil(height/block),t);
      small.drawImage(ctx.canvas,x,y,width,height,0,0,small.canvas.width,small.canvas.height);
      ctx.clearRect(x,y,width,height);
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(small.canvas,x,y,width,height);
      release(small);
    } else {
      ctx.fillStyle=color(v.color,t);
      ctx.fillRect(x,y,width,height);
    }
  }
  return finish(ctx,t,'redacted',t('处理区域 ','Regions processed · ')+boxes.length);
}
function rotate(image,v,t) {
  const angle=number(v.angle,0,270,t);
  check(angle%90===0,t,'请选择 90 度的整数倍。','Choose a multiple of 90 degrees.');
  const {width:w,height:h}=image;
  const ctx=angle%180===0 ? surface(w,h,t) : surface(h,w,t);
  ctx.translate(ctx.canvas.width/2,ctx.canvas.height/2);
  ctx.rotate(angle*Math.PI/180);
  ctx.scale(v.flipX?-1:1,v.flipY?-1:1);
  ctx.drawImage(image,-w/2,-h/2);
  return finish(ctx,t,'rotated');
}
function watermark(image,v,t) {
  const text=v.text.trim();
  check(text.length>0 && text.length<=80,t,'水印需填写 1 到 80 个字符。','Use 1 to 80 characters for the watermark.');
  const {width:w,height:h}=image;
  const ctx=surface(w,h,t);
  ctx.drawImage(image,0,0);
  ctx.globalAlpha=number(v.opacity,10,100,t)/100;
  ctx.fillStyle=color(v.color,t);
  const size=Math.min(number(v.size,8,240,t),Math.max(1,Math.floor(h/3)));
  ctx.font='600 '+size+'px sans-serif';
  ctx.textBaseline='middle';
  ctx.textAlign='center';
  ctx.shadowColor='rgba(0,0,0,.35)';
  ctx.shadowBlur=2;
  const pad=Math.min(size*0.55, w*.07, h*.07);
  if (v.position==='tile') {
    ctx.translate(w/2,h/2);
    ctx.rotate(-Math.PI/6);
    const d=Math.hypot(w,h);
    const stepX=Math.max(d/9,Math.min(d/2,ctx.measureText(text).width+size*2));
    const stepY=Math.max(d/14,size*3);
    for (let j=-Math.ceil(d/stepY/2);j<=Math.ceil(d/stepY/2);j++)
      for(let i=-Math.ceil(d/stepX/2);i<=Math.ceil(d/stepX/2);i++)
        ctx.fillText(text,i*stepX+(j%2)*stepX/2,j*stepY,stepX*.87);
  } else {
    const middle=v.position==='center',right=v.position==='right';
    ctx.textAlign=middle?'center':right?'right':'left';
    ctx.fillText(text,middle?w/2:right?w-pad:pad,middle?h/2:h-pad-size*.6,w-2*pad);
  }
  return finish(ctx,t,'watermark');
}
function palette(image,v,t) {
  const limit=number(v.count,2,12,t);
  const scale=Math.min(1,256/Math.max(image.width,image.height));
  const w=Math.max(1,Math.round(image.width*scale)),h=Math.max(1,Math.round(image.height*scale));
  const ctx=surface(w,h,t);
  ctx.drawImage(image,0,0,w,h);
  const {data}=ctx.getImageData(0,0,w,h);
  release(ctx);
  let total=0;
  const cells=new Map();
  for (let i=0;i<data.length;i+=4) {
    const r=data[i],g=data[i+1],b=data[i+2],a=data[i+3];
    if (a<128) continue;
    const bin=((r>>4)<<8)|((g>>4)<<4)|(b>>4);
    const c=cells.get(bin)??[0,0,0,0];
    c[0]+=r;c[1]+=g;c[2]+=b;c[3]++;total++;
    cells.set(bin,c);
  }
  check(total,t,'没有检测到足够不透明的像素。','No sufficiently opaque pixels found.');
  const rows=[...cells.values()].sort((a,b)=>b[3]-a[3]).slice(0,limit).map(cell=>{
    const rgb=cell.slice(0,3).map(n=>Math.round(n/cell[3]));
    const hex='#'+rgb.map(n=>n.toString(16).toUpperCase().padStart(2,'0')).join('');
    return [hex,'rgb('+rgb.join(', ')+')',(100*cell[3]/total).toFixed(1)+'%'];
  });
  const colors=rows.map(r=>r[0]);
  return {colors,table:{headers:['HEX','RGB',t('样本占比','Sample share')],rows},
    name:'palette.css',text:':root {\n'+colors.map((c,i)=>'  --swatch-'+(i+1)+': '+c+';').join('\n')+'\n}',
    summary:t('采样像素 ','Pixels sampled · ')+total+t('，按相近颜色分组。',' · grouped by color bucket.')};
}
function drawFit(ctx,image,x,y,w,h,fill=false) {
  const scale=fill?Math.max(w/image.width,h/image.height):Math.min(w/image.width,h/image.height);
  const tw=image.width*scale,th=image.height*scale;
  ctx.save();
  ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.drawImage(image,x+(w-tw)/2,y+(h-th)/2,tw,th);
  ctx.restore();
}
async function ico(image,v,t) {
  const sizes=[16,32,48,64,128,256];
  const header=new DataView(new ArrayBuffer(6+16*sizes.length));
  header.setUint16(2,1,true);
  header.setUint16(4,sizes.length,true);
  const files=[];
  let offset=header.byteLength;
  for (const [i,size] of sizes.entries()) {
    const ctx=surface(size,size,t);
    drawFit(ctx,image,0,0,size,size,v.fit==='fill');
    const png=await encode(ctx,t);
    release(ctx);
    const start=6+i*16;
    // A zero in either one-byte dimension denotes a 256-pixel icon.
    header.setUint8(start,size%256);
    header.setUint8(start+1,size%256);
    header.setUint16(start+4,1,true);
    header.setUint16(start+6,32,true);
    header.setUint32(start+8,png.size,true);
    header.setUint32(start+12,offset,true);
    files.push(png);offset+=png.size;
  }
  return {files:[{name:'favicon.ico',blob:new Blob([header,...files],{type:'image/x-icon'})},
    {name:'favicon-256.png',blob:files.at(-1)}],summary:'ICO · '+sizes.join(', ')+' px + PNG'};
}
async function join(v,t) {
  const list=await photos(v,t);
  const vertical=v.direction==='vertical',gap=number(v.gap,0,120,t);
  const sizes=[];
  for (const image of list) sizes.push(await decoded(image,t,b=>vertical?[b.width,b.height]:[b.height,b.width]));
  const edge=number(v.edge,0,4096,t)||Math.min(...sizes.map(([a])=>a));
  const lengths=sizes.map(([a,b])=>Math.max(1,Math.round(b*edge/a)));
  const length=lengths.reduce((a,b)=>a+b)+gap*(sizes.length-1);
  const ctx=surface(vertical?edge:length,vertical?length:edge,t,v.bg);
  let pos=0;
  for (const [i,photo] of list.entries()) {
    await decoded(photo,t,b=>{
      if (vertical) ctx.drawImage(b,0,pos,edge,lengths[i]);
      else ctx.drawImage(b,pos,0,lengths[i],edge);
    });
    pos+=lengths[i]+gap;
  }
  return finish(ctx,t,'joined');
}
async function contactSheet(v,t) {
  const list=await photos(v,t);
  const cols=Math.min(list.length,number(v.columns,1,4,t)),side=number(v.side,96,1200,t);
  const label=v.indices?Math.max(24,Math.round(side*.08)):0;
  const rows=Math.ceil(list.length/cols);
  const ctx=surface(12+cols*(side+12),12+rows*(side+12+label),t,v.bg);
  ctx.font='600 '+Math.floor(label*.6)+'px sans-serif';
  const bg=color(v.bg,t).slice(1).match(/../g).map(c=>parseInt(c,16));
  ctx.fillStyle=(bg[0]*.299+bg[1]*.587+bg[2]*.114)>145?'#172029':'#fff';
  ctx.textAlign='center';ctx.textBaseline='middle';
  for (const [i,photo] of list.entries()) {
    const x=12+(i%cols)*(side+12),y=12+Math.floor(i/cols)*(side+12+label);
    await decoded(photo,t,b=>drawFit(ctx,b,x,y,side,side,v.fit==='fill'));
    if (label) ctx.fillText(String(i+1),x+side/2,y+side+label/2);
  }
  return finish(ctx,t,'contact-sheet',cols+' × '+rows);
}

async function imageData(v,t) {
  const cap=1_500_000;
  if (v.mode==='decode') {
    const value=v.data?.trim()||'';
    check(value.length<=2_000_050,t,'Data URL 太长，图片最多 1.5 MB。','Data URL too long. Use an image up to 1.5 MB.');
    const prefix=/^data:(image\/(?:png|jpeg|webp));base64,/i.exec(value);
    const data=value.slice(prefix?.[0].length||0);
    check(prefix && data && data.length%4===0 && /^[a-zA-Z0-9+/]+={0,2}$/.test(data),t,
      '请粘贴完整的 PNG、JPEG 或 WebP Base64 Data URL。','Paste a complete PNG, JPEG or WebP Base64 data URL.');
    let bytes;
    try {bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));}
    catch {throw new Error(t('Base64 内容无效。','Invalid Base64 content.'));}
    const picture=await photo(new Blob([bytes]),t);
    check(bytes.length<=cap && picture.type===prefix[1].toLowerCase(),t,'图片过大或格式与声明不符。','Image too large or type does not match the declaration.');
    return decoded(picture,t,b=>({
      files:[{name:'picture.'+picture.type.split('/')[1],blob:picture.blob}],
      summary:b.width+' × '+b.height+' px · '+bytes.length+' bytes',
    }));
  }
  const picture=await photo(oneFile(v.file,cap,t),t);
  const dims=await decoded(picture,t,b=>b.width+' × '+b.height+' px');
  const text=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(new Error(t('文件无法读取。','Unable to read the file.')));
    reader.readAsDataURL(picture.blob);
  });
  return {name:'image-data-url.txt',text,summary:dims+' · '+text.length+t(' 个字符',' characters')};
}
async function picturesPdf(v,t) {
  const list=await photos(v,t);
  const {PDFDocument}=await import('pdf-lib');
  const doc=await PDFDocument.create();
  const margin=number(v.margin,0,72,t),quality=number(v.quality,50,98,t)/100;
  let bytes=0;
  for (const entry of list) {
    const {jpeg,width,height}=await decoded(entry,t,async image=>{
      const {width,height}=image;
      const ctx=surface(width,height,t,'#ffffff');
      try {
        ctx.drawImage(image,0,0);
        return {jpeg:await encode(ctx,t,'image/jpeg',quality),width,height};
      } finally {release(ctx);}
    });
    bytes+=jpeg.size;
    check(bytes<=OUTPUT_BYTES,t,...LARGE);
    const aspect=width/height;
    const landscape=v.paper==='auto' && aspect>1;
    const [w,h]=landscape?[841.89,595.28]:[595.28,841.89];
    const page=doc.addPage([w,h]);
    const scale=Math.min((w-margin*2)/width,(h-margin*2)/height);
    const photo=await doc.embedJpg(await jpeg.arrayBuffer());
    page.drawImage(photo,{x:(w-width*scale)/2,y:(h-height*scale)/2,width:width*scale,height:height*scale});
  }
  return pdfResult(doc,'pictures.pdf',list.length+t(' 页 · A4',' pages · A4'),t);
}
async function pdfResult(doc,name,summary,t) {
  const bytes=await doc.save();
  check(bytes.byteLength<=OUTPUT_BYTES,t,...LARGE);
  return {summary,files:[{name,blob:new Blob([bytes],{type:'application/pdf'})}]};
}
async function numbered(v,t) {
  const file=oneFile(v.file,12_000_000,t);
  const {PDFDocument,StandardFonts,rgb,degrees}=await import('pdf-lib');
  let doc;
  try {
    const bytes=await file.arrayBuffer();
    if (bytes.byteLength<8 || ascii(new DataView(bytes),0)!=='%PDF') throw new Error();
    doc=await PDFDocument.load(bytes,{updateMetadata:false});
  } catch {
    throw new Error(t('需要完整、未加密的普通 PDF。','Use a complete, unencrypted PDF.'));
  }
  const pages=doc.getPages();
  check(pages.length>0 && pages.length<=150,t,'页数必须在 1 到 150 页之间。','Use a PDF with 1 to 150 pages.');
  const start=number(v.page,1,pages.length,t),first=number(v.start,1,9999,t),size=number(v.size,8,24,t);
  const font=await doc.embedFont(StandardFonts.Helvetica);
  for (let i=start-1;i<pages.length;i++) {
    const page=pages[i];
    const angle=(page.getRotation().angle%360+360)%360;
    const {x,y,width:w,height:h}=page.getCropBox();
    const [width,height]=angle%180?[h,w]:[w,h];
    const n=first+i-start+1;
    const label=v.style==='total'?n+' / '+(first+pages.length-start):String(n);
    const span=font.widthOfTextAtSize(label,size);
    check(Number.isFinite(width+height) && angle%90===0 && width>=span+36 && height>=size+36,t,
      '页边空间不足或旋转角度无效，请检查文档和字号。','Insufficient margins or unsupported page rotation. Check the PDF and font size.');
    const px=v.position==='right'?width-span-18:(width-span)/2;
    const py=v.position==='top'?height-size-18:18;
    // Map a point in the visible, rotated crop box back into page coordinates.
    const [dx,dy]=angle===90?[w-py,px]:angle===180?[w-px,h-py]:angle===270?[py,h-px]:[px,py];
    page.drawText(label,{font,size,x:x+dx,y:y+dy,rotate:degrees(angle),color:rgb(.15,.15,.15)});
  }
  return pdfResult(doc,'numbered.pdf',t('已加页码 ','Numbered pages · ')+(pages.length-start+1)+' / '+pages.length,t);
}

// PCM trimming copies complete sample frames and drops unrelated metadata chunks.
function wavHeader(rate,channels,bits,length) {
  const out=new DataView(new ArrayBuffer(44));
  const mark=(pos,text)=>[...text].forEach((ch,i)=>out.setUint8(pos+i,ch.charCodeAt(0)));
  const align=channels*bits/8;
  mark(0,'RIFF');out.setUint32(4,36+length+(length&1),true);mark(8,'WAVE');mark(12,'fmt ');
  out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,channels,true);
  out.setUint32(24,rate,true);out.setUint32(28,rate*align,true);out.setUint16(32,align,true);
  out.setUint16(34,bits,true);mark(36,'data');out.setUint32(40,length,true);
  return out;
}
async function trimWav(v,t) {
  const file=oneFile(v.file,24_000_000,t);
  const bytes=await file.arrayBuffer();
  const view=new DataView(bytes);
  const valid=ok=>check(ok,t,'请选择有效的单声道或双声道 PCM WAV 文件（8、16、24 或 32 位）。',
    'Choose a valid mono or stereo PCM WAV file (8, 16, 24 or 32 bit).');
  valid(bytes.byteLength>=44 && ascii(view,0)==='RIFF' && ascii(view,8)==='WAVE');
  const bound=view.getUint32(4,true)+8;
  valid(bound<=bytes.byteLength);
  let fmt,offset,length;
  for (let i=12,n=0;i+8<=bound && n<4096;n++) {
    const tag=ascii(view,i),size=view.getUint32(i+4,true),begin=i+8;
    valid(begin+size<=bound);
    if (tag==='fmt ') {
      valid(!fmt && size>=16 && view.getUint16(begin,true)===1);
      fmt=begin;
    }
    if (tag==='data') {valid(!offset);offset=begin;length=size;}
    i=begin+size+(size&1);
  }
  valid(fmt && offset && length);
  const channels=view.getUint16(fmt+2,true),rate=view.getUint32(fmt+4,true),bits=view.getUint16(fmt+14,true);
  const align=channels*bits/8;
  valid((channels===1||channels===2) && rate>=8000 && rate<=192000 && [8,16,24,32].includes(bits)
    && view.getUint16(fmt+12,true)===align && view.getUint32(fmt+8,true)===rate*align && length%align===0);
  const frames=length/align;
  const start=Math.round(number(v.start,0,3600,t,false)*rate);
  const end=Number(v.end)?Math.round(number(v.end,0,3600,t,false)*rate):frames;
  const duration=(frames/rate).toFixed(3);
  check(start>=0 && start<end && end<=frames,t,'选区超出音频范围或为空。总长 '+duration+' 秒。',
    'Invalid or empty interval. Total duration '+duration+' s.');
  const segment=new Uint8Array(bytes,offset+start*align,(end-start)*align);
  const header=wavHeader(rate,channels,bits,segment.byteLength);
  return {
    files:[{name:'clip.wav',blob:new Blob([header,segment,new Uint8Array(segment.byteLength&1)],{type:'audio/wav'})}],
    summary:t('原长 ','Original ')+duration+' s · '+t('截取 ','Clip ')+((end-start)/rate).toFixed(3)+' s · '+rate+' Hz · '+bits+' bit',
  };
}

async function sampleImages(t,count=1) {
  const files=[];
  for (let i=0;i<count;i++) {
    const ctx=surface(640,400,t,['#164055','#365841','#8b3c27','#542e55'][i]);
    ctx.fillStyle='#f6d695';ctx.beginPath();ctx.arc(480,100,51,0,2*Math.PI);ctx.fill();
    ctx.fillStyle='#81b9a2';ctx.beginPath();ctx.moveTo(0,335);ctx.lineTo(215,130);ctx.lineTo(455,348);
    ctx.lineTo(540,208);ctx.lineTo(640,292);ctx.lineTo(640,400);ctx.lineTo(0,400);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='600 28px sans-serif';
    ctx.fillText(t('样例 ','Sample ')+(i+1),40,65);
    const blob=await encode(ctx,t);
    release(ctx);
    files.push(new File([blob],'sample-'+(i+1)+'.png',{type:'image/png'}));
  }
  return {file:files};
}
async function samplePdf() {
  const {PDFDocument,StandardFonts}=await import('pdf-lib');
  const doc=await PDFDocument.create(),font=await doc.embedFont(StandardFonts.Helvetica);
  for (const text of ['Cover','Introduction','Appendix']) {
    doc.addPage([420,594]).drawText(text,{font,x:28,y:495,size:28});
  }
  const file=new File([await doc.save()],'sample.pdf',{type:'application/pdf'});
  return {file:[file],page:2};
}
function sampleWav() {
  // A short isolated test tone, with silence at both ends.
  const rate=16000,view=new DataView(new ArrayBuffer(4*rate));
  for (let i=rate/2;i<rate*1.5;i++) {
    const amplitude=Math.min(1,(i-rate/2)/320,(rate*1.5-i)/320);
    view.setInt16(i*2,Math.round(amplitude*4500*Math.sin(2*Math.PI*440*i/rate)),true);
  }
  return {file:[new File([wavHeader(rate,1,16,view.byteLength),view],'test-tone.wav',{type:'audio/wav'})],start:.5,end:1.5};
}

export function tools(zh) {
  const t=lang(zh);
  const numeric=(key,label,value,min,max,step=1)=>({key,type:'number',label,value,min,max,step});
  const select=(key,label,options)=>({key,type:'select',label,value:options[0][0],options});
  const paint=(key,label,value)=>({key,type:'color',label,value});
  const file={key:'file',type:'file',label:t('选择图片','Choose an image'),wide:true,accept:PHOTO,
    help:t('静态 PNG、JPEG 或 WebP。最多 12 MB、1600 万像素，最长边 8192 像素。','Still PNG, JPEG or WebP. Up to 12 MB, 16 MP and 8,192 px per side.')};
  const files={...file,multiple:true,label:t('选择图片（最多 8 张）','Choose images (up to 8)'),
    help:t('静态 PNG、JPEG 或 WebP。单张最多 12 MB、1600 万像素。合计 30 MB、3200 万像素。','Still PNG, JPEG or WebP. 12 MB and 16 MP per image. 30 MB and 32 MP in total.')};
  const order={key:'order',type:'text',optional:true,label:t('文件顺序','File order'),placeholder:'3,1,2',
    help:t('按选择顺序从 1 编号。留空沿用原顺序。','Numbered from 1 in selection order. Leave blank to keep that order.')};
  const bg=paint('bg',t('背景色','Background'),'#ffffff');
  const fit=select('fit',t('方形布局','Square layout'),[['contain',t('保留整图','Fit inside')],['fill',t('居中裁满','Crop to fill')]]);
  const box=[
    numeric('x',t('左侧 X（像素）','Left X (px)'),0,0,8191),numeric('y',t('顶部 Y（像素）','Top Y (px)'),0,0,8191),
    numeric('width',t('宽度（像素）','Width (px)'),200,1,SIDE),numeric('height',t('高度（像素）','Height (px)'),100,1,SIDE),
  ];
  const raster=(id,icon,title,description,keywords,action,fields,run,extras={})=>({
    id,icon,title,description,keywords,action,category:'media',fields:[file,...fields],
    sample:()=>sampleImages(t),run:v=>edit(v.file,t,b=>run(b,v,t)),...extras,
  });
  const batch=(id,icon,title,description,keywords,action,fields,run)=>({
    id,icon,title,description,keywords,action,category:id==='images-pdf'?'files':'media',
    fields:[files,order,...fields],sample:()=>sampleImages(t,3),run:v=>run(v,t),
  });
  return [
    batch('images-pdf','files',t('图片转 PDF','Images to PDF'),
      t('把多张照片排成一个 A4 文档，每张一页，可设置页边距和方向。','Make an A4 document with one photo per page, adjustable margins and orientation.'),
      'jpg jpeg png webp to pdf 图片转PDF 照片 合并 文档 扫描件',t('生成 PDF','Create PDF'),[
        select('paper',t('页面方向','Orientation'),[['auto',t('跟随图片','Match image')],['portrait',t('统一竖版','Always portrait')]]),
        numeric('margin',t('四周留白（点）','Margin (pt)'),24,0,72),
        {...numeric('quality',t('JPEG 质量（%）','JPEG quality (%)'),90,50,98),help:t('透明部分填白，图片重新编码。','Photos are re-encoded on white.')},
      ],picturesPdf),
    batch('image-join','gallery-vertical-end',t('多图拼接长图','Join images'),
      t('把截图纵向拼成长图，或横向并排，按比例对齐边缘。','Join screenshots vertically or horizontally with a common width or height.'),
      'stitch screenshots vertical horizontal combine 长截图 长图 拼图 拼接 合并',t('拼接图片','Join images'),[
        select('direction',t('拼接方向','Direction'),[['vertical',t('从上到下','Top to bottom')],['horizontal',t('从左到右','Left to right')]]),
        {...numeric('edge',t('对齐边长（像素）','Common side (px)'),0,0,4096),
          help:t('纵拼填宽度，横拼填高度。0 使用最小边长。','Width for vertical, height for horizontal. Set 0 for the smallest.')},
        numeric('gap',t('间距（像素）','Gap (px)'),0,0,120),bg,
      ],join),
    raster('image-crop','crop',t('图片裁剪','Crop an image'),
      t('框选要保留的区域，按原图像素精确裁剪为 PNG。','Select a rectangle and save it as a PNG at original resolution.'),
      'crop photo cut rectangle 图片 裁剪 照片 截取 坐标',t('裁剪为 PNG','Crop to PNG'),box,crop,
      {sample:async()=>({...await sampleImages(t),x:380,y:0,width:200,height:200})}),
    raster('image-watermark','stamp',t('图片文字水印','Text watermark'),
      t('给照片加署名或用途说明，可居中、靠边或斜向平铺。','Add a credit or usage note at the edge, in the center or tiled diagonally.'),
      'photo watermark overlay signature 水印 图片 文字 署名 平铺',t('添加水印','Apply watermark'),[
        {key:'text',type:'text',label:t('水印文字','Watermark text'),maxLength:80,wide:true,placeholder:t('例如 仅供预览','For example, Preview only')},
        select('position',t('位置','Position'),[['right',t('右下','Bottom right')],['left',t('左下','Bottom left')],['center',t('居中','Center')],['tile',t('斜向平铺','Diagonal tiles')]]),
        numeric('size',t('字号（像素）','Font size (px)'),32,8,240),
        numeric('opacity',t('不透明度（%）','Opacity (%)'),75,10,100),paint('color',t('文字颜色','Text color'),'#ffffff'),
      ],watermark,{sample:async()=>({...await sampleImages(t),text:t('仅供预览','Preview only')})}),
    raster('image-redact','scan-line',t('图片遮挡与马赛克','Redact an image'),
      t('用实心色块遮住截图里的姓名、地址等信息，可增加多个区域。','Cover names and addresses on a screenshot. Mark several regions in one pass.'),
      'privacy hide pixelate mosaic screenshot 打码 涂黑 马赛克 图片 隐私 遮挡',t('生成遮挡图','Apply masks'),[
        ...box,select('mode',t('处理方式','Mask type'),[['solid',t('不透明色块','Solid cover')],['pixel',t('马赛克效果','Pixelate')]]),
        paint('color',t('实心色块颜色','Cover color'),'#111111'),numeric('block',t('马赛克块宽（像素）','Pixel block (px)'),20,4,100),
        {key:'extra',type:'textarea',optional:true,label:t('附加选区（每行 x,y,宽,高）','More regions (x,y,width,height per line)'),rows:2,wide:true,maxLength:500,placeholder:'80,120,100,40'},
      ],redact,{note:t('敏感文字请用不透明色块。马赛克可能保留可辨认的细节。分享前放大检查下载的图片。','Use a solid cover for private information. Pixelation may leave details recognizable. Zoom in and check the download before sharing.')}),
    raster('image-palette','palette',t('提取图片配色','Extract a color palette'),
      t('从照片中提取常见颜色，查看 HEX、RGB、占比与 CSS 变量。','Find common colors in a photo, with HEX, RGB, sample shares and CSS variables.'),
      'color palette swatches hex rgb css 取色 配色 色板 色卡 图片',t('提取配色','Extract colors'),[
        numeric('count',t('最多提取颜色数','Maximum colors'),6,2,12),
      ],palette,{note:t('将图片缩至最长边 256 像素以内，忽略透明度超过一半的像素。占比是近似值。','Samples use a longest side of up to 256 px and exclude pixels below half opacity. Shares are approximate.')}),
    raster('image-ico','app-window',t('生成 ICO 网站图标','Create a favicon'),
      t('一张图生成六种尺寸的 ICO 和一份 256 像素 PNG 预览。','Create one ICO with six icon sizes and a separate 256 px PNG preview.'),
      'ico favicon browser icon png website convert 图标 网页 网站 生成 转ICO',t('生成图标','Create icons'),[fit],ico),
    {
      id:'image-data-url',icon:'file-code',category:'convert',title:t('图片与 Data URL 互转','Image ↔ data URL'),
      description:t('把小图编码为 Base64 数据地址，或从完整数据地址还原图片。','Turn a small image into a Base64 data URL or restore the original image from one.'),
      keywords:'base64 encode decode image data uri url 图片 转换 编码 解码 还原',
      action:t('转换','Convert'),fields:[
        select('mode',t('方向','Direction'),[['encode',t('图片 → Data URL','Image → data URL')],['decode',t('Data URL → 图片','Data URL → image')]]),
        {...file,optional:true,help:t('仅编码时选择。PNG、JPEG、WebP，最多 1.5 MB。','Choose for encoding only. PNG, JPEG or WebP up to 1.5 MB.')},
        {key:'data',type:'textarea',label:t('还原时粘贴 Data URL','Paste a data URL for decoding'),wide:true,optional:true,rows:4,maxLength:2_000_050,placeholder:'data:image/png;base64,…'},
      ],note:t('保留原始图片字节和可能含有位置的元数据。Data URL 可以直接还原，分享前请检查隐私。','The original bytes and metadata, including possible location data, are preserved. Anyone with the URL can restore the image.'),
      sample:async()=>({...await sampleImages(t),mode:'encode'}),run:v=>imageData(v,t),
    },
    {
      id:'pdf-numbers',icon:'list-ordered',category:'files',title:t('PDF 添加页码','Number PDF pages'),
      description:t('从指定页起编号，跳过封面，选择页眉或页脚位置。','Skip the cover and number pages in the header or footer.'),
      keywords:'pdf pages pagination numbering footer 目录 页码 编号 角标 页脚',action:t('添加页码','Number pages'),
      fields:[
        {key:'file',type:'file',accept:'application/pdf,.pdf',wide:true,label:t('选择 PDF','Choose a PDF'),help:t('未加密，最多 150 页、12 MB。','Unencrypted, up to 150 pages and 12 MB.')},
        numeric('page',t('从第几页开始','First page to label'),1,1,150),numeric('start',t('首个编号','Starting number'),1,1,9999),
        select('position',t('位置','Position'),[['bottom',t('底部居中','Bottom center')],['right',t('右下角','Bottom right')],['top',t('顶部居中','Top center')]]),
        select('style',t('格式','Format'),[['number','1'],['total',t('编号 / 末页编号','Number / last number')]]),numeric('size',t('字号（点）','Font size (pt)'),12,8,24),
      ],
      note:t('保留原件并检查页边内容。新增编号可能遮住原文，改动可能使数字签名失效。','Keep your original. Check for overlapping text in the margins. Edits can invalidate digital signatures.'),
      sample:samplePdf,run:v=>numbered(v,t),
    },
    {
      id:'wav-trim',icon:'audio-lines',category:'media',title:t('WAV 音频剪辑','Trim WAV audio'),
      description:t('按秒截取录音，保留原采样率、声道和位深，可试听结果。','Cut a recording by time, keeping the sample rate, channels and bit depth. Preview the clip.'),
      keywords:'audio sound wave cut trim wav 录音 截取 音频 剪辑 剪切',action:t('截取音频','Trim audio'),
      fields:[
        {key:'file',type:'file',accept:'audio/wav,.wav',wide:true,label:t('选择 WAV 文件','Choose a WAV file'),
          help:t('PCM，单声道或双声道，8/16/24/32 位，8–192 kHz，最多 24 MB。','Mono or stereo PCM, 8/16/24/32-bit, 8–192 kHz. Up to 24 MB.')},
        numeric('start',t('开始秒数','Start (s)'),0,0,3600,.001),
        {...numeric('end',t('结束秒数','End (s)'),0,0,3600,.001),help:t('0 表示截到结尾。','Use 0 for the end of the recording.')},
      ],note:t('输出只含音频片段，不保留原文件的标记和附加信息。','The clip contains audio only. Markers and other metadata are omitted.'),
      sample:sampleWav,run:v=>trimWav(v,t),
    },
    raster('image-rotate','rotate-cw',t('图片旋转与镜像','Rotate and flip images'),
      t('左右或上下翻转照片，再旋转 90°、180° 或 270°，保留全部画面。','Flip a photo horizontally or vertically, then rotate it without losing the edges.'),
      'rotate mirror turn flip photo 旋转 照片 图片 镜像 反转 翻转',t('生成图片','Apply orientation'),[
        select('angle',t('顺时针旋转','Clockwise rotation'),[['90','90°'],['180','180°'],['270','270°'],['0',t('不旋转','No rotation')]]),
        {key:'flipX',type:'checkbox',label:t('左右镜像','Flip horizontally'),value:false},
        {key:'flipY',type:'checkbox',label:t('上下镜像','Flip vertically'),value:false},
      ],rotate),
    batch('image-contact-sheet','layout-grid',t('照片索引拼版','Photo contact sheet'),
      t('把多张照片排成带编号的缩略图网格，方便挑选、校样和打印。','Arrange numbered thumbnails in a grid for selection, proofing or printing.'),
      'contact sheet photo grid print thumbnail 网格 组图 图片 拼版 索引 缩略图',t('生成拼版','Create sheet'),[
        numeric('columns',t('每行张数','Columns'),3,1,4),numeric('side',t('单格边长（像素）','Cell size (px)'),320,96,1200),fit,bg,
        {key:'indices',type:'checkbox',label:t('显示顺序编号','Number thumbnails'),value:true},
      ],contactSheet),
  ];
}

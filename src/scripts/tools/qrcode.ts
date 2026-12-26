import {encodeQR,type ErrorCorrection} from 'qr';
import { byteCount, tr, UserError } from './input';

export function qrCode(value:string,size:number,ecc:ErrorCorrection,canvas:HTMLCanvasElement) {
  const bytes = byteCount(value);
  if (bytes>1200) throw new UserError(tr('文字太长，最多支持 1200 个 UTF-8 字节。','Shorten the input to 1,200 UTF-8 bytes or fewer.'));
  const options = {ecc,border:4};
  const cells = encodeQR(value,'raw',options);
  const pixel = Math.floor(size/cells.length);
  const origin = Math.floor((size-pixel*cells.length)/2);
  canvas.height = canvas.width = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,size,size);
  ctx.fillStyle = '#000';
  cells.forEach((row,y)=>row.forEach((on,x)=>{
    if (on) ctx.fillRect(origin+x*pixel,origin+y*pixel,pixel,pixel);
  }));
  const vector = encodeQR(value,'svg',options).replace('<path ', '<rect width="100%" height="100%" fill="white"/><path ');
  const svg = new Blob([vector],{type:'image/svg+xml'});
  const png = new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error()),'image/png'));
  return {svg,png,bytes};
}

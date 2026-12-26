type Preview = (files:File[],zh:boolean)=>Promise<{blob:Blob;width:number;height:number}>;
export function regionPicker(form:HTMLFormElement,preview:Preview,zh:boolean){
  const host=form.querySelector<HTMLElement>('#kit-region')!;
  const canvas=host.querySelector('canvas')!;
  const ctx=canvas.getContext('2d')!;
  const fields=['x','y','width','height'].map(key=>form.querySelector<HTMLInputElement>('#k-'+key)!);
  const source=document.createElement('canvas');
  let ticket=0,w=0,h=0;
  let start:number[]|undefined;
  function clear(){
    ticket++;
    host.hidden=true;
    start=undefined;
    source.width=source.height=canvas.width=canvas.height=w=h=0;
  }
  function paint(){
    if(!w||!h)return;
    const [x,y,width,height]=fields.map(el=>el.valueAsNumber);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(source,0,0);
    if(![x,y,width,height].every(Number.isFinite))return;
    const sx=canvas.width/w,sy=canvas.height/h;
    ctx.fillStyle='rgba(7,26,42,.46)';
    ctx.beginPath();ctx.rect(0,0,canvas.width,canvas.height);ctx.rect(x*sx,y*sy,width*sx,height*sy);ctx.fill('evenodd');
    ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(x*sx,y*sy,width*sx,height*sy);
    ctx.strokeStyle='#20584d';ctx.lineWidth=1;ctx.strokeRect(x*sx,y*sy,width*sx,height*sy);
  }
  async function load(files:File[],defaults:boolean){
    clear();
    const seq=ticket;
    if(!files.length)return;
    const {blob,width,height}=await preview(files,zh);
    if(seq!==ticket)return;
    const img=await createImageBitmap(blob);
    try{
      if(seq!==ticket)return;
      w=width;h=height;
      const k=Math.min(1,1280/Math.max(w,h));
      canvas.width=source.width=Math.max(1,Math.round(w*k));
      canvas.height=source.height=Math.max(1,Math.round(h*k));
      source.getContext('2d')!.drawImage(img,0,0,canvas.width,canvas.height);
      if(defaults){
        const [x,y]=[Math.floor(w/4),Math.floor(h/4)];
        [x,y,Math.max(1,w-x*2),Math.max(1,h-y*2)].forEach((n,i)=>fields[i].value=String(n));
      }
      host.hidden=false;
      paint();
    }finally{img.close()}
  }
  function point(e:PointerEvent){
    const rect=canvas.getBoundingClientRect();
    return [Math.min(w,Math.max(0,Math.round((e.clientX-rect.left)*w/rect.width))),
      Math.min(h,Math.max(0,Math.round((e.clientY-rect.top)*h/rect.height)))];
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);start=point(e);
  };
  function update(e:PointerEvent){
    if(!e.isPrimary||!start)return;
    const [a,b]=start,[x,y]=point(e);
    if(a===x||b===y)return;
    [Math.min(x,a),Math.min(y,b),Math.abs(a-x),Math.abs(b-y)].forEach((v,i)=>fields[i].value=String(v));
    fields[0].dispatchEvent(new Event('input',{bubbles:true}));
  }
  canvas.onpointermove=update;
  canvas.onpointerup=e=>{if(e.isPrimary){update(e);start=undefined}};
  canvas.onpointercancel=()=>{start=undefined};
  return {clear,load,paint};
}

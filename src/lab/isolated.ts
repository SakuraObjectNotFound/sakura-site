import program from 'virtual:lab-worker';

import type { Reply } from './client';
import { base, runtimes } from './assets.mjs';

// Keep only verified binaries in memory. Each run gets a fresh copy and its own interpreter.
type Mode='java'|'py';
type Entry = {
  controller:AbortController;
  subscribers:Set<(data:Reply)=>void>;
  promise:Promise<ArrayBuffer>;
  ready:boolean;
};
const cache = new Map<string,Entry>();

async function download(name:string, integrity:string, entry:Entry):Promise<ArrayBuffer> {
  const {signal}=entry.controller;
  for(let attempt=0;;attempt++){
    let response:Response|undefined;
    try {
      response=await fetch(base+name+'.bin',{
        credentials:'omit',signal,redirect:'error',integrity,cache:attempt?'reload':'default'
      });
      if(!response.ok)throw new Error(name);
      const bytes=await response.arrayBuffer();
      entry.ready=true;
      return bytes;
    }catch(error){
      if(attempt||signal.aborted||(response&&!response.ok&&response.status<500&&response.status!==408))throw error;
      for(const report of entry.subscribers)report({retrying:true});
      await new Promise(resolve=>setTimeout(resolve,600));
      if(signal.aborted)throw error;
    }
  }
}

function acquire(name:string,integrity:string,signal:AbortSignal,report:(data:Reply)=>void){
  let entry=cache.get(name);
  if(!entry){
    const next:Entry={controller:new AbortController(),subscribers:new Set(),ready:false,
      promise:Promise.resolve().then(()=>download(name,integrity,next)).catch(error=>{
        if(cache.get(name)===next)cache.delete(name);
        throw error;
      })};
    cache.set(name,next);
    entry=next;
  }
  const slot=entry;
  slot.subscribers.add(report);
  signal.addEventListener('abort',()=>{
    slot.subscribers.delete(report);
    if(!slot.ready&&!slot.subscribers.size){
      if(cache.get(name)===slot)cache.delete(name);
      slot.controller.abort();
    }
  },{once:true});
  return slot.promise;
}

// Only this fixed bootstrap runs in the frame. User text travels as structured data.
const frameSource = `<!doctype html><meta http-equiv="Content-Security-Policy"
 content="default-src 'none'; connect-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:">
<script>
addEventListener('message', event => {
  if (event.source !== parent || !event.ports[0]) return;
  const port = event.ports[0];
  const {program, request} = event.data;
  const fail = () => port.postMessage({setupFailed:true});
  try {
    const url = URL.createObjectURL(new Blob([program], {type:'text/javascript'}));
    const vm = new Worker(url);
    vm.onmessage = e => port.postMessage(e.data);
    vm.onerror = fail;
    port.onmessage = () => { vm.terminate(); URL.revokeObjectURL(url); };
    vm.postMessage(request, request.assets);
  } catch { fail(); }
}, {once:true});
</script>`;

export function startRuntime(mode: Mode, source: string, input: string,
                             notify: (data: Reply) => void) {
  const abort = new AbortController();
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox','allow-scripts');
  frame.hidden = true;
  frame.title = mode === 'java' ? 'Java' : 'Python';
  const channel = new MessageChannel();
  channel.port1.onmessage = ({data}) => notify(data);
  const paths = runtimes[mode];
  // Retiring a language must not interrupt another live consumer.
  // Its verified HTTP cache can satisfy a later return without retaining both heaps.
  const names=new Set<string>(paths.map(([name])=>name));
  for(const name of cache.keys())if(!names.has(name))cache.delete(name);
  let loaded = 0;
  const report=(data:Reply)=>{if(!abort.signal.aborted)notify(data)};
  const ready = new Promise<void>(resolve => frame.onload = () => resolve());
  frame.srcdoc = frameSource;
  document.body.append(frame);
  const assets = Promise.all(paths.map(async ([name, integrity]) => {
    const file=await acquire(name,integrity,abort.signal,report);
    if(abort.signal.aborted)throw new Error('Stopped');
    notify({loaded:++loaded,total:paths.length});
    return file.slice(0);
  }));
  Promise.all([ready, assets]).then(([,buffers]) => {
    if (!abort.signal.aborted) frame.contentWindow!.postMessage({
      program, request:{mode, source, input, assets:buffers}
    }, '*', [channel.port2, ...buffers]);
  }).catch(() => { if (!abort.signal.aborted) notify({setupFailed:true}); });
  return {terminate() {
    if(abort.signal.aborted)return;
    abort.abort();
    frame.onload=null;
    channel.port1.postMessage('stop');
    channel.port1.onmessage=null;
    channel.port1.close();
    channel.port2.close();
    frame.remove();
  }};
}

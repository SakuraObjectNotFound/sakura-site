import program from 'virtual:lab-worker';

import type { Reply } from './client';
import { base, runtimes } from './assets.mjs';

// Keep only verified binaries in memory. Each run gets a fresh copy and its own interpreter.
const cache = new Map<string,ArrayBuffer>();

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

export function startRuntime(mode: 'java'|'py', source: string, input: string,
                             notify: (data: Reply) => void) {
  const abort = new AbortController();
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox','allow-scripts');
  frame.hidden = true;
  frame.title = mode === 'java' ? 'Java' : 'Python';
  const channel = new MessageChannel();
  channel.port1.onmessage = ({data}) => notify(data);
  const paths = runtimes[mode];
  let loaded = 0;
  const ready = new Promise<void>(resolve => frame.onload = () => resolve());
  frame.srcdoc = frameSource;
  document.body.append(frame);
  const assets = Promise.all(paths.map(async ([name, integrity]) => {
    let file = cache.get(name);
    if (!file) {
      // Retry only this download, never a user's program. Both requests verify the same file.
      const download = async (retry:boolean):Promise<ArrayBuffer> => {
        let response:Response|undefined;
        try {
          response = await fetch(base + name + '.bin', {
            credentials:'omit', signal:abort.signal, redirect:'error', integrity,
            cache:retry ? 'reload' : 'default'
          });
          if (!response.ok) throw new Error(name);
          return await response.arrayBuffer();
        } catch (error) {
          if (retry || abort.signal.aborted ||
              (response && !response.ok && response.status < 500 && response.status !== 408)) throw error;
          notify({retrying:true});
          await new Promise(resolve=>setTimeout(resolve,600));
          if (abort.signal.aborted) throw error;
          return download(true);
        }
      };
      file = await download(false);
      cache.set(name, file);
    }
    if (!abort.signal.aborted) notify({loaded:++loaded, total:paths.length});
    return file.slice(0);
  }));
  Promise.all([ready, assets]).then(([,buffers]) => {
    if (!abort.signal.aborted) frame.contentWindow!.postMessage({
      program, request:{mode, source, input, assets:buffers}
    }, '*', [channel.port2, ...buffers]);
  }).catch(() => { if (!abort.signal.aborted) notify({setupFailed:true}); });
  return {terminate() {
    abort.abort();
    channel.port1.postMessage('stop');
    channel.port1.close();
    frame.remove();
  }};
}

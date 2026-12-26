import type { Mode } from './problems';

export type Verification = {target:string, calls:string[]};
export type Reply = {
  checks?:string[], failedCall?:number,
  retrying?: boolean, loaded?: number, total?: number, running?: boolean, compiling?: boolean, error?: string, stack?: string, truncated?: boolean,
  output?: string, elapsed?: number, unsupported?: boolean, setupFailed?: boolean, timeout?: boolean
};
export type Run = {terminate(): void};

export function start(mode: Mode, source: string, input: string, notify: (reply: Reply) => void, verification?:Verification): Run {
  if (mode === 'py' || mode === 'java') {
    let child: Run | undefined;
    let stopped = false;
    import('./isolated').then(({startRuntime}) => {
      if (!stopped) child = startRuntime(mode, source, input, notify);
    }).catch(() => { if (!stopped) notify({setupFailed:true}); });
    return {terminate() { stopped = true; child?.terminate(); }};
  }
  const worker = new Worker(new URL('./runner.ts',import.meta.url), {type:'module'});
  worker.onmessage = ({data}) => notify(data);
  worker.onerror = () => notify({setupFailed:true});
  worker.postMessage({source,typescript:mode==='ts',verification});
  return worker;
}

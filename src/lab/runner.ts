import wasm from '@jitl/quickjs-wasmfile-release-sync/wasm?url';
import variant from '@jitl/quickjs-wasmfile-release-sync';
import { newQuickJSWASMModuleFromVariant, newVariant } from 'quickjs-emscripten-core';

// Only bounded strings cross the VM boundary. No JS host objects or APIs are exposed.
self.onmessage = async ({data}) => {
  let lines: string[] = [], remaining = 12000;
  const send = (payload:object) => self.postMessage(payload);
  try {
    let source = String(data.source);
    if (source.length > 48000) throw new Error('Source exceeds 48,000 characters.');
    if (data.typescript) {
      const {transform} = await import('sucrase');
      source = transform(source, { transforms:['typescript'] }).code;
    }
    const module = await newQuickJSWASMModuleFromVariant(newVariant(variant, {wasmLocation:wasm}));
    const vm = module.newContext();
    try {
      vm.runtime.setMemoryLimit(16*1024*1024);
      vm.runtime.setMaxStackSize(512*1024);
      const write = vm.newFunction('write', value => {
        if (!value || remaining <= 0 || lines.length >= 200) return;
        const text = vm.getString(value).slice(0,remaining);
        lines.push(text);
        remaining -= text.length + 1;
      });
      vm.setProp(vm.global,'__write',write);
      write.dispose();
      vm.unwrapResult(vm.evalCode(`(function(write) {
        delete globalThis.__write;
        const log = (...args) => write(args.map(v => {
          if (typeof v !== "object") return String(v);
          try { return JSON.stringify(v) || String(v); } catch { return "[object]"; }
        }).join(" ").slice(0,12000));
        globalThis.console = {log, info:log, error:log, warn:log};
        globalThis.print = log;
      })(__write);`)).dispose();
      const start = performance.now();
      vm.runtime.setInterruptHandler(() => performance.now() - start > 2000);
      send({running:true});
      const result = vm.evalCode(source,'exercise.' + (data.typescript?'ts':'js'));
      if (result.error) {
        const error = result.error;
        try {
          const str = (key:string) => {
            const field = vm.getProp(error,key);
            try {return vm.typeof(field)==='string'? vm.getString(field).slice(0,800) : '';}
            finally {field.dispose();}
          };
          const detail = [str('name'),str('message')].filter(Boolean).join(': ') || 'Runtime error';
          send({error:detail,stack:str('stack'),output:lines.join('\n'),timeout:performance.now()-start>=2000});
        } finally {error.dispose();}
      } else {
        result.value.dispose();
        send({output:lines.join('\n'),truncated:remaining<=0 || lines.length>=200, elapsed:Math.round(performance.now()-start)});
      }
    } finally {vm.dispose();}
  } catch (error) {
    send({error:String(error).slice(0,900),output:lines.join('\n')});
  }
};

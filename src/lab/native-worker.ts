import { WASI, OpenFile, File, ConsoleStdout, PreopenDirectory, Directory } from '@bjorn3/browser_wasi_shim';
import { load } from './vendor/compiler.wasm-runtime.js';

type Request = { mode: 'py'|'java', source: string, input: string, assets: ArrayBuffer[] };
const send = (data: object) => self.postMessage(data);
let standard = '', errors = '', size = 0;
function write(text: string, error = false) {
  if (size + text.length > 12000) throw new RangeError('Output limit');
  if (error) errors += text;
  else standard += text;
  size += text.length;
}
async function unpack(buffer: ArrayBuffer) {
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
async function python({source, input, assets}: Request) {
  const [wasm, library] = await Promise.all(assets.map(unpack));
  const stdout = new TextDecoder(), stderr = new TextDecoder();
  const lib = new PreopenDirectory('/lib', new Map<string, File|Directory>([
    ['python315.zip', new File(library, {readonly:true})],
    ['python3.15', new Directory(new Map([['lib-dynload', new Directory(new Map())]]))]
  ]));
  const wasi = new WASI(
    ['python', '-S', '-B', '-u', '-c', source],
    ['PYTHONHOME=/', 'PYTHONPATH=/lib/python315.zip', 'PYTHONUTF8=1', 'NO_COLOR=1', 'PYTHONIOENCODING=utf-8'],
    [
      new OpenFile(new File(new TextEncoder().encode(input), {readonly:true})),
      new ConsoleStdout(bytes => write(stdout.decode(bytes, {stream:true}))),
      new ConsoleStdout(bytes => write(stderr.decode(bytes, {stream:true}), true)), lib
    ], {debug:false}
  );
  const module = await WebAssembly.compile(wasm);
  const instance = await WebAssembly.instantiate(module, {wasi_snapshot_preview1:wasi.wasiImport});
  const start = performance.now();
  send({running:true});
  const status = wasi.start(instance as Parameters<typeof wasi.start>[0]);
  write(stdout.decode());
  write(stderr.decode(), true);
  if (status) throw new Error(errors || 'Python exit ' + status);
  return start;
}

async function java({source, input, assets}: Request) {
  if (!WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,3,1,95,0]))) {
    send({unsupported:true});
    return;
  }
  send({compiling:true});
  const compiler = (await load(await unpack(assets[0]), {noAutoImports:true})).exports.createCompiler();
  compiler.setSdk(new Int8Array(assets[1]));
  compiler.setTeaVMClasslib(new Int8Array(assets[2]));
  const diagnostics: string[] = [];
  compiler.onDiagnostic((d: {severity:string, type:string, message:string, lineNumber:number, columnNumber:number}) => {
    if (d.severity !== 'error' || diagnostics.length >= 5) return;
    const prefix = d.type === 'javac' ? [d.lineNumber, d.columnNumber].join(':') + '  ' : '';
    diagnostics.push(prefix + d.message.slice(0,400));
  });
  const name = source.match(/\bpublic\s+(?:(?:final|abstract)\s+)*(?:class|enum|record|interface)\s+([\w$]+)/m)?.[1] || 'Main';
  compiler.addSourceFile(name + '.java', source);
  if (!compiler.compile()) throw new Error(diagnostics.join('\n') || 'javac');
  const classes: string[] = compiler.detectMainClasses();
  const mainClass = classes.find(c => c === 'Main' || c.endsWith('.Main')) ?? classes[0];
  if (!mainClass) throw new Error('public static void main(String[] args)');
  // Retain the Java exception text even when the Wasm bridge omits the message.
  const dot = mainClass.lastIndexOf('.');
  const prefix = mainClass.slice(0, dot + 1);
  const entry = mainClass.endsWith('SakuraLabEntry') ? 'SakuraLabEntry2' : 'SakuraLabEntry';
  compiler.addSourceFile(entry + '.java', (dot < 0 ? '' : 'package ' + mainClass.slice(0,dot) + ';') +
    'class ' + entry + ' { public static void main(String[] args) throws Throwable {' +
    'try {' + mainClass.slice(dot+1).replaceAll('$','.') + '.main(args);}' +
    'catch(Throwable failure){ System.err.println(failure.toString()); throw failure; } } }');
  if (!compiler.compile()) throw new Error(diagnostics.join('\n') || 'javac');
  const ok = await compiler.generateWebAssembly({outputName:'app', mainClass:prefix+entry, strictMode:true, asyncEnabled:false});
  if (!ok) throw new Error(diagnostics.join('\n') || 'TeaVM');
  const code = compiler.getWebAssemblyOutputFile('app.wasm');
  const program = await load(code, {noAutoImports:true, installImports(imports) {
    imports.teavmConsole.putcharStdout = n => write(String.fromCharCode(n));
    imports.teavmConsole.putcharStderr = n => write(String.fromCharCode(n), true);
  }});
  const start = performance.now();
  send({running:true});
  await program.exports.main(input.trim() ? input.trim().split(/\s+/) : []);
  return start;
}

self.onmessage = async ({data}: MessageEvent<Request>) => {
  try {
    const start = data.mode === 'java' ? await java(data) : await python(data);
    if (start !== undefined) send({output:standard, stack:errors, elapsed:Math.round(performance.now()-start)});
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message === 'Output limit' || size >= 12000) send({output:standard, truncated:true});
    else send({output:standard, error:(errors || message || 'Runtime error').slice(0,2000),
      unsupported:err instanceof WebAssembly.CompileError});
  }
};

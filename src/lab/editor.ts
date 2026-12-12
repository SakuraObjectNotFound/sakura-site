import { basicSetup } from 'codemirror';
import { EditorState, Prec } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { javascript, scopeCompletionSource } from '@codemirror/lang-javascript';
import { startCompletion, acceptCompletion } from '@codemirror/autocomplete';
import { exercises } from './exercises';

export function mountLab() {
  const root = document.querySelector<HTMLElement>('[data-code-lab]')!;
  const zh = root.dataset.lang === 'zh';
  const t = (a:string,b:string) => zh ? a:b;
  const get = <T extends HTMLElement = HTMLElement>(id:string) => root.querySelector<T>('#lab-'+id)!;
  const task = get<HTMLSelectElement>('task'), mode = get<HTMLSelectElement>('mode');
  const output = get('output'), state = get('state'), saved = get('saved');
  const run = get<HTMLButtonElement>('run'), stop = get<HTMLButtonElement>('stop');
  const editor = new EditorView({parent:get('editor')});
  const drafts = new Map<string,string>();
  let key = '', starter = '', target = '', worker: Worker | null = null, timer = 0;
  for (const ex of exercises(zh,false)) task.add(new Option(ex.title,ex.id));
  const [initial,initialMode] = location.hash.slice(1).split('/');
  if (initialMode === 'ts') mode.value = 'ts';
  if (Array.from(task.options).some(opt=>opt.value===initial)) task.value = initial;
  function end(message = '', error = false) {
    window.clearTimeout(timer);
    worker?.terminate();
    worker = null;
    run.hidden = false;
    run.disabled = false;
    stop.hidden = true;
    state.textContent = message;
    state.dataset.status = error ? 'error':'idle';
  }
  function runCode() {
    if (worker) return;
    output.textContent = '';
    state.textContent = t('正在准备运行环境…','Preparing the runtime…');
    state.dataset.status = 'idle';
    run.hidden = true;
    stop.hidden = false;
    try {
      const w = new Worker(new URL('./runner.ts',import.meta.url), {type:'module'});
      worker = w;
      const timedOut = () => end(t('运行超过 2 秒，已停止。','Stopped after two seconds.'),true);
      timer = window.setTimeout(() => end(t('运行环境加载超时，请重试。','Runtime load timed out. Please retry.'),true),18000);
      w.onmessage = ({data}) => {
        if (worker !== w) return;
        if (data.running) {
          window.clearTimeout(timer);
          state.textContent = t('运行中…','Running…');
          timer = window.setTimeout(timedOut,2100);
          return;
        }
        output.textContent = [data.output,data.error,data.stack].filter(Boolean).join('\n') ||
          t('没有输出。试试 console.log()。','No output. Try console.log().');
        if (data.timeout) return timedOut();
        if (data.error) return end(t('运行出错，请查看控制台。','Check the error above.'), true);
        if (data.truncated) return end(t('输出过长，已截断。','Output truncated.'), true);
        const ok = target === data.output.trim();
        const note = !target ? t('运行完成','Done') : ok ? t('已达到目标输出','Output matches') : t('与目标还有差异','Try again');
        end(note + ' · ' + data.elapsed + ' ms');
        if (ok && target) state.dataset.status = 'pass';
      };
      w.onerror = () => { if (w===worker) end(t('运行器加载失败，请刷新或重试。','Runner unavailable. Reload or retry.'),true); };
      w.postMessage({source:editor.state.doc.toString(),typescript:mode.value==='ts'});
    } catch { end(t('当前浏览器无法启动运行器。','Could not start the browser worker.'), true); }
  }
  function open(reset=false) {
    end();
    if (key && !reset) drafts.set(key,editor.state.doc.toString());
    const typescript = mode.value==='ts';
    const exercise = exercises(zh,typescript).find(ex=>ex.id===task.value)!;
    key = 'sakura:code:v1:' + task.value + ':' + mode.value;
    starter = exercise.code;
    target = exercise.target;
    const js = javascript({typescript});
    let source = drafts.get(key);
    saved.textContent = '';
    try {
      if (source === undefined) source = localStorage.getItem(key) ?? undefined;
      if (source && localStorage.getItem(key)===source) saved.textContent = t('已恢复本机草稿','Local draft restored');
    } catch {}
    get('prompt').textContent = exercise.prompt;
    get('target').textContent = target;
    get('expected').hidden = !target;
    get('hint').textContent = exercise.hint;
    get<HTMLDetailsElement>('help').open = false;
    output.textContent = t('运行代码，在此查看输出。','Run your code to see its output.');
    editor.setState(EditorState.create({doc:source ?? starter, extensions:[
      basicSetup, js,
      js.language.data.of({autocomplete:scopeCompletionSource({
        Math, JSON, Array, Number, String, Object, Set, Map, Date, RegExp, Boolean, parseFloat, parseInt,
        console: Object.assign(Object.create(null), {log:console.log, warn:console.warn, error:console.error, info:console.info})
      })}),
      Prec.highest(keymap.of([{key:'Mod-Enter',run:()=>{runCode();return true;}},{key:'Tab',run:acceptCompletion}])),
      EditorView.contentAttributes.of({'aria-label': t('代码编辑器','Code editor'),autocapitalize:'off',spellcheck:'false'}),
      EditorView.lineWrapping,
      EditorView.updateListener.of(change=>{
        if (change.docChanged) {
          saved.textContent = t('有未保存的修改','Unsaved edits');
          if (worker) end(t('代码已修改，请重新运行。','Code changed. Run again.'));
          else if (state.textContent) {state.dataset.status='idle'; state.textContent=t('上次运行的结果','Previous run');}
        }
      })
    ]}));
  }
  run.onclick = runCode;
  stop.onclick = () => end(t('已手动停止。','Stopped.'));
  get('complete').onclick = () => {editor.focus();startCompletion(editor);};
  get('clear').onclick = () => {output.textContent='';if (!worker) state.textContent='';};
  get('save').onclick = () => {
    try {
      localStorage.setItem(key,editor.state.doc.toString());
      saved.textContent=t('已保存到本机','Saved locally');
    } catch {saved.textContent=t('浏览器未允许保存。','Storage unavailable.');}
  };
  get('reset').onclick = () => {
    if (!confirm(t('恢复初始代码并清除此练习当前语言的本机草稿？','Restore the starter code and delete the local draft for this exercise and language?'))) return;
    drafts.delete(key);
    try { localStorage.removeItem(key); } catch { saved.textContent=t('无法清除本机草稿。','Could not clear the draft.');return; }
    open(true);
  };
  task.onchange = mode.onchange = () => {
    history.replaceState(null, '', '#' + task.value + (mode.value === 'ts' ? '/ts' : ''));
    open();
  };
  window.addEventListener('pagehide',()=>end());
  open();
}

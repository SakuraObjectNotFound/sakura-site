import { exercises } from './exercises';

export function mountLab() {
  const root = document.querySelector<HTMLElement>('[data-code-lab]')!;
  const zh = root.dataset.lang === 'zh';
  const t = (a:string,b:string) => zh ? a:b;
  const get = <T extends HTMLElement = HTMLElement>(id:string) => root.querySelector<T>('#lab-'+id)!;
  const task = get<HTMLSelectElement>('task'), mode = get<HTMLSelectElement>('mode');
  const output = get('output'), state = get('state'), saved = get('saved');
  const run = get<HTMLButtonElement>('run'), stop = get<HTMLButtonElement>('stop');
  const native = get<HTMLTextAreaElement>('source');
  const next = get<HTMLButtonElement>('next');
  const article = get<HTMLAnchorElement>('article');
  const tasks = exercises(zh, false);
  const challenges = tasks.filter(ex => ex.target);
  const passed = new Set<string>();
  let editor: ReturnType<typeof import('./enhanced').enhance> | undefined;
  let loading: Promise<void> | undefined;
  let committed: string | null = null;
  const read = () => editor ? editor.read() : native.value;

  function upgrade() {
    return loading ??= import('./enhanced').then(async ({enhance}) => {
      // Never replace an active text field during input or an IME composition.
      if (document.activeElement === native) {
        await new Promise<void>(resolve => native.addEventListener('blur', () => resolve(), {once:true}));
      }
      const container = document.createElement('div');
      const instance = enhance(container, native.getAttribute('aria-label')!, edited);
      instance.load(native.value, mode.value === 'ts', native.selectionStart, native.selectionEnd);
      native.hidden = true;
      get('editor').append(container);
      editor = instance;
      get('basic').hidden = true;
    }).catch(() => {
      loading = undefined;
      get('basic').hidden = false;
    });
  }
  function progress() {
    const count = passed.size + ' / ' + challenges.length;
    get('progress').textContent = t('本页已完成 ' + count, count + ' solved this visit');
    for (const option of task.options) {
      option.text = (passed.has(option.value) ? '✓ ' : '') + tasks[option.index].title;
    }
  }
  function edited() {
    const clean = read() === (committed ?? starter);
    saved.textContent = clean ? (committed === null ? '' : t('已保存到本机','Saved locally')) :
      t('有未保存的修改','Unsaved edits');
    next.hidden = true;
    if (worker) end(t('代码已修改，请重新运行。','Code changed. Run again.'));
    else if (state.textContent) {
      state.dataset.status='idle';
      state.textContent=t('上次运行的结果','Previous run');
    }
  }
  const drafts = new Map<string,string>();
  let key = '', starter = '', target = '', worker: Worker | null = null, timer = 0;
  function fromHash() {
    const [id,language] = location.hash.slice(1).split('/');
    task.value = tasks.some(ex => ex.id === id) ? id : tasks[0].id;
    mode.value = language === 'ts' ? 'ts' : 'js';
  }
  function end(message = '', error = false) {
    window.clearTimeout(timer);
    worker?.terminate();
    worker = null;
    next.hidden = true;
    run.hidden = false;
    run.disabled = false;
    stop.hidden = true;
    state.textContent = message;
    state.dataset.status = error ? 'error':'idle';
  }
  function finish(message: string, error = false) {
    end(message, error);
    if (!window.matchMedia('(max-width:820px)').matches) return;
    // Keep the stop button within reach until the worker has actually finished.
    requestAnimationFrame(() => {
      if (state.textContent !== message) return;
      const consolePane = output.closest<HTMLElement>('.lab-out')!;
      const rect = consolePane.getBoundingClientRect();
      if (rect.top < 64 || rect.bottom > innerHeight) consolePane.scrollIntoView({block:'start'});
    });
  }
  function runCode() {
    if (worker) return;
    const source = read();
    if (source.length > 48000) {
      output.textContent = '';
      return finish(t('代码超过 48,000 个字符，请缩短后再运行。','Shorten the code to 48,000 characters or fewer.'), true);
    }
    output.textContent = '';
    state.textContent = t('正在准备运行环境…','Preparing the runtime…');
    state.dataset.status = 'idle';
    next.hidden = true;
    run.hidden = true;
    stop.hidden = false;
    try {
      const w = new Worker(new URL('./runner.ts',import.meta.url), {type:'module'});
      worker = w;
      const timedOut = () => finish(t('运行超过 2 秒，已停止。','Stopped after two seconds.'),true);
      timer = window.setTimeout(() => finish(t('运行环境加载超时，请重试。','Runtime load timed out. Please retry.'),true),18000);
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
        if (data.error) return finish(t('运行出错，请查看控制台。','Check the error above.'), true);
        if (data.truncated) return finish(t('输出过长，已截断。','Output truncated.'), true);
        const actual = data.output.trim();
        const elapsed = ' · ' + data.elapsed + ' ms';
        if (!target) return finish(t('运行完成','Done') + elapsed);
        if (actual !== target) {
          const lines = actual.split('\n'), expected = target.split('\n');
          let i = 0;
          while (lines[i] === expected[i]) i++;
          const line = String(i + 1);
          const note = i >= expected.length ? t('第 ' + line + ' 行是多余的输出。','Extra output on line ' + line + '.') :
            !actual || i >= lines.length ? t('缺少第 ' + line + ' 行。','Missing output on line ' + line + '.') :
            t('第 ' + line + ' 行与目标不同。','Line ' + line + ' differs from the target.');
          finish(note + '\n' + t('预期','Expected') + '  ' + (expected[i] ?? '—') +
            '\n' + t('实际','Received') + '  ' + (lines[i]?.slice(0,100) || '—'));
          state.dataset.status = 'miss';
          return;
        }
        passed.add(task.value);
        progress();
        finish(t('已达到目标输出','Output matches') + elapsed);
        state.dataset.status = 'pass';
        next.hidden = passed.size === challenges.length;
      };
      w.onerror = () => { if (w===worker) finish(t('运行器加载失败，请刷新或重试。','Runner unavailable. Reload or retry.'),true); };
      w.postMessage({source,typescript:mode.value==='ts'});
    } catch { finish(t('当前浏览器无法启动运行器。','Could not start the browser worker.'), true); }
  }
  function open(reset=false) {
    end();
    if (key && !reset) drafts.set(key,read());
    const typescript = mode.value==='ts';
    const exercise = exercises(zh,typescript).find(ex=>ex.id===task.value)!;
    key = 'sakura:code:v1:' + task.value + ':' + mode.value;
    starter = exercise.code;
    target = exercise.target;
    committed = null;
    try { committed = localStorage.getItem(key); } catch {}
    const source = drafts.get(key) ?? committed ?? starter;
    saved.textContent = source !== (committed ?? starter) ? t('有未保存的修改','Unsaved edits') :
      committed !== null ? t('已恢复本机草稿','Local draft restored') : '';
    article.hidden = !exercise.article;
    if (exercise.article) article.href = (zh ? '/zh' : '') + '/blog/' + exercise.article + '/';
    else article.removeAttribute('href');
    get('prompt').textContent = exercise.prompt;
    get('target').textContent = target;
    get('expected').hidden = !target;
    get('hint').textContent = exercise.hint;
    get<HTMLDetailsElement>('help').open = false;
    output.textContent = t('运行代码，在此查看输出。','Run your code to see its output.');
    if (editor) editor.load(source, typescript);
    else {
      native.value = source;
      native.setSelectionRange(0, 0);
    }
  }
  run.onclick = runCode;
  stop.onclick = () => end(t('已手动停止。','Stopped.'));
  get('complete').onclick = async () => {
    if (!editor) { native.blur(); await upgrade(); }
    if (editor) editor.complete();
    else native.focus();
  };
  get('back').onclick = () => {
    get('editor').closest('.lab-pane')?.scrollIntoView({block:'start'});
    mode.focus({preventScroll:true});
  };
  get('clear').onclick = () => {output.textContent='';if (!worker) end();};
  get('save').onclick = () => {
    try {
      const value = read();
      localStorage.setItem(key, value);
      committed = value;
      saved.textContent=t('已保存到本机','Saved locally');
    } catch {saved.textContent=t('浏览器未允许保存。','Storage unavailable.');}
  };
  get('reset').onclick = () => {
    if (!confirm(t('恢复初始代码并清除此练习当前语言的本机草稿？','Restore the starter code and delete the local draft for this exercise and language?'))) return;
    try { localStorage.removeItem(key); } catch { saved.textContent=t('无法清除本机草稿。','Could not clear the draft.');return; }
    drafts.delete(key);
    open(true);
  };
  function select() {
    history.replaceState(null, '', '#' + task.value + (mode.value === 'ts' ? '/ts' : ''));
    open();
  }
  task.onchange = mode.onchange = select;
  next.onclick = () => {
    const start = task.selectedIndex + 1;
    const upcoming = [...challenges.slice(start), ...challenges.slice(0,start)].find(ex => !passed.has(ex.id));
    if (!upcoming) return;
    task.value = upcoming.id;
    select();
    task.focus({preventScroll:true});
    task.closest('.lab-brief')?.scrollIntoView({block:'nearest'});
  };
  native.oninput = edited;
  get('editor').addEventListener('keydown', event => {
    if (event.isComposing || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
    if (event.key === 'Enter') runCode();
    else if (event.key.toLowerCase() === 's') get('save').click();
    else if (event.code === 'Space' && !editor) get('complete').click();
    else return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  window.addEventListener('hashchange', () => { fromHash(); open(); });
  window.addEventListener('pagehide', () => { if (worker) end(); });
  fromHash();
  open();
  progress();
  const enhanceWhenReady = () => void upgrade();
  const network = (navigator as Navigator & {connection?: {saveData?: boolean, effectiveType?:string}}).connection;
  if (network?.saveData || network?.effectiveType?.endsWith('2g')) {
    get('basic').hidden = false;
  } else if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(enhanceWhenReady, {timeout:1200});
  } else window.setTimeout(enhanceWhenReady, 150);
}

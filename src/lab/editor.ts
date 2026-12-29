import { practiceHint } from '../data/practice-hints';
import { handOffSearch, readSearch } from '../scripts/search-state';
import { args, matchesProblem, problems, progressKey, solved, template, withTests, type Challenge, type Mode } from './problems';
import { start, type Run, type Reply } from './client';
import { rememberLanguage } from './practice-language';
import { rememberStep } from '../scripts/learning-resume';
import { languageLink, passStudyState, takeStudyState } from '../scripts/study-switch';
import { downloadDraft, removeDraft, setDraftPath } from './code-drafts';
import { port } from './ports';
import { codePaths, codeSteps, codeStepKey } from '../data/code-paths';
import { aiProgressKey, exercises, failedCheck, passedExercises } from './exercises';
import { diverged, tabDrafts, withDraftLock } from './code-drafts';

export function mountLab() {
  const root = document.querySelector<HTMLElement>('[data-code-lab]')!;
  const zh = root.dataset.lang === 'zh';
  const t = (a:string,b:string) => zh ? a:b;
  const get = <T extends HTMLElement = HTMLElement>(id:string) => root.querySelector<T>('#lab-'+id)!;
  // Keep the exercise hash intact while moving around the mobile editor.
  const jump = root.querySelector<HTMLElement>('.work-jump')!;
  const landscape=window.matchMedia('(max-width:820px) and (max-height:480px) and (orientation:landscape)');
  const sections = [...jump.querySelectorAll<HTMLButtonElement>('[data-jump]')].map(button => {
    const section = get(button.dataset.jump!);
    button.onclick = () => {
      root.toggleAttribute('data-focused',landscape.matches && section.id==='lab-code');
      section.focus({preventScroll:true});
      section.scrollIntoView({block:'start'});
    };
    return {button,section};
  });
  jump.hidden = false;
  get('go-code').onclick=()=>jump.querySelector<HTMLButtonElement>('[data-jump=code]')!.click();
  get('exit-focus').onclick=()=>{
    root.removeAttribute('data-focused');
    get('code').focus({preventScroll:true});
    get('code').scrollIntoView({block:'start'});
  };
  landscape.addEventListener('change',()=>root.removeAttribute('data-focused'));
  function updateJump() {
    if (!jump.offsetHeight) return;
    const top = jump.getBoundingClientRect().bottom + 28;
    let current = sections[0].button;
    for (const {button,section} of sections) {
      if (section.getBoundingClientRect().top <= top) current = button;
    }
    for (const {button} of sections) {
      if (button === current) button.setAttribute('aria-current','location');
      else button.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateJump, { passive:true });
  window.addEventListener('resize', updateJump);
  updateJump();
  const task = get<HTMLSelectElement>('task'), mode = get<HTMLSelectElement>('mode');
  const output = get('output'), state = get('state'), saved = get('saved');
  const run = get<HTMLButtonElement>('run'), stop = get<HTMLButtonElement>('stop');
  const native = get<HTMLTextAreaElement>('source');
  const next = get<HTMLButtonElement>('next');
  const saveNext = get<HTMLButtonElement>('save-next');
  const resultStatus = get('code-status');
  const progressStatus = get('progress-status');
  const retryProgress = get<HTMLButtonElement>('retry-progress');
  const discard = get<HTMLButtonElement>('discard');
  const conflict = get('conflict');
  const compare = get<HTMLDetailsElement>('compare');
  const demo = get<HTMLButtonElement>('demo');
  const article = get<HTMLAnchorElement>('article');
  const origin = readSearch();
  const options = new URLSearchParams(origin.filters ?? location.search);
  if(origin.query)options.set('q',origin.query);
  handOffSearch('a[data-language-switch]',()=>origin);
  handOffSearch('#lab-bank',()=>({
    ...origin,task:origin.task ? task.value : undefined
  }));
  const solo = options.get('study') === 'solo';
  const track = solo ? ':solo' : '';
  const routes = (zh?'/zh':'')+'/learn/'+(solo?'?study=solo':'');
  get('solo').hidden = !solo;
  get<HTMLAnchorElement>('all').href = routes+'#practice';
  const tasks = exercises(zh, false);
  const challenges = tasks.filter(ex => ex.target);
  let passed = passedExercises(aiProgressKey+track);
  const pendingAI = new Set<string>();
  const bank = problems(zh);
  const selection = bank.filter(p=>matchesProblem(p,options));
  const courses = codePaths(zh);
  const guided = ['java','coding'].includes(options.get('path') ?? '');
  let course: typeof courses[number] | undefined;
  let coursePasses = codeSteps(codeStepKey+track);
  let completed = solved(progressKey+track);
  const titles = new Map([...tasks,...bank].map(ex => [ex.id,ex.title]));
  const reference = get<HTMLDetailsElement>('solution');
  const input = get<HTMLTextAreaElement>('input');
  const stdin = get<HTMLDetailsElement>('stdin');
  const inputs = new Map<string,string>();
  const incoming=takeStudyState<{key:string;value:string}>('stdin');
  const dialog=get<HTMLDialogElement>('switch');
  let destination:HTMLAnchorElement|undefined;
  let switching=false;
  window.addEventListener('click',event=>{
    if(guardLeave(event))return;
    const link=languageLink(event);
    if(!link||switching||stdin.hidden||!input.value)return;
    event.preventDefault();
    event.stopImmediatePropagation();
    destination=link;
    get('switch-warning').hidden=true;
    dialog.showModal();
  },true);
  get('switch-cancel').onclick=()=>dialog.close();
  function switchLanguage(keep:boolean){
    if(!destination)return;
    if(keep&&!passStudyState('stdin',{key,value:input.value})){
      get('switch-warning').hidden=false;
      return;
    }
    dialog.close();
    switching=true;
    try{destination.click()}finally{switching=false}
  }
  get('switch-keep').onclick=()=>switchLanguage(true);
  get('switch-drop').onclick=()=>switchLanguage(false);
  const language = () => mode.value as Mode;
  let challenge: Challenge | undefined;
  const pendingCourse = new Set<string>(), pendingBank = new Set<string>();
  function storePass(storageKey:string, id:string, pending:Set<string>, current:Set<string>) {
    current.add(id);
    try {
      const raw=JSON.parse(localStorage.getItem(storageKey)??'[]');
      if(!Array.isArray(raw))throw new Error('Invalid progress');
      if(!raw.includes(id))localStorage.setItem(storageKey,JSON.stringify([...raw,id]));
      pending.delete(id);
    }catch{pending.add(id)}
  }
  function recordPass(){
    if(challenge){
      if(courses.some(path=>path.steps.some(step=>step.id===task.value)))
        storePass(codeStepKey+track,language()+':'+challenge.id,pendingCourse,coursePasses);
      storePass(progressKey+track,challenge.id,pendingBank,completed);
    }else{
      rememberLanguage(language());
      storePass(aiProgressKey+track,task.value,pendingAI,passed);
    }
    progress();
    rememberProgress();
  }
  function pendingPass(){
    return challenge ? pendingCourse.has(language()+':'+challenge.id)||pendingBank.has(challenge.id) : pendingAI.has(task.value);
  }
  function rememberProgress(){
    if((course||!challenge)&&!pendingPass())rememberStep(course?.id??'practice',remaining()?.id,track);
  }
  retryProgress.onclick=()=>{
    if(state.dataset.status!=='pass')return;
    recordPass();
    resultActions();
  };
  function results(lines: string[] = []) {
    if (!challenge) return;
    const rows = get('rows');
    rows.replaceChildren();
    let matches = 0;
    for (const [index, example] of challenge.examples.entries()) {
      const line = document.createElement('tr');
      const expected = String(example[1]);
      const value = lines[index];
      const correct = value === expected;
      if (correct) matches++;
      if (lines.length) line.dataset.result = correct ? 'pass' : 'miss';
      const actual = !lines.length ? '—' : (correct ? '✓ ' : '× ') + (value?.slice(0,48) || '—');
      for (const text of [args(example), expected, actual]) {
        const cell = document.createElement('td');
        cell.textContent = text;
        line.append(cell);
      }
      rows.append(line);
    }
    const count = matches + ' / ' + challenge.examples.length;
    get('score').textContent = lines.length ? t('用例匹配 ','Cases matched ') + count : t('测试用例','Test cases');
  }
  let editor: ReturnType<typeof import('./enhanced').enhance> | undefined;
  let loading: Promise<void> | undefined;
  let committed: string | null = null;
  let latest: string | null = null;
  let deleted = false;
  const drafts = tabDrafts();
  const read = () => editor ? editor.read() : native.value;
  const leave = get<HTMLDialogElement>('leave');
  let leaving:HTMLAnchorElement|undefined;
  function guardLeave(event:MouseEvent){
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return false;
    const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]');
    if(!link || link.hasAttribute('download') || (link.target && link.target!=='_self'))return false;
    if(link.origin===location.origin && link.pathname===location.pathname && link.search===location.search && link.hash)return false;
    const unsaved=drafts.unsafe(key)?key:drafts.firstUnsafe();
    if(!unsaved)return false;
    event.preventDefault();
    event.stopImmediatePropagation();
    // Protect earlier tasks too, even if the learner moved on in this tab.
    if(unsaved!==key){
      const [id,lang]=unsaved.slice('sakura:code:v1:'.length).split(':');
      task.value=id;
      mode.value=lang;
      select();
    }
    leaving=link;
    get('leave-message').textContent=task.selectedOptions[0].text+' · '+mode.selectedOptions[0].text;
    leave.showModal();
    return true;
  }
  get('leave-cancel').onclick=()=>leave.close();
  get('leave-download').onclick=()=>downloadDraft(read(),task.value,language(),solo);
  get('leave-save').onclick=async()=>{
    await persist('save');
    if(!conflict.hidden){leave.close();revealConflict();return}
    if(drafts.unsafe(key)||committed!==read()){
      get('leave-message').textContent=t('保存失败。请下载代码或留在本页。','Save failed. Download your code or stay here.');
      return;
    }
    leave.close();
    leaving?.click();
  };
  get('leave-drop').onclick=()=>{
    if(!stdin.hidden) inputs.set(key,input.value);
    drafts.put(key,null);
    open(true);
    leave.close();
    leaving?.click();
  };
  const progressCleared = () => challenge
    ? !completed.has(challenge.id) || (!!course && !coursePasses.has(language()+':'+challenge.id))
    : !passed.has(task.value);

  function resultActions(newPass=false) {
    const success=state.dataset.status==='pass';
    const dirty=read()!==committed;
    const cleared=success && progressCleared();
    const temporary=!cleared && pendingPass();
    progressStatus.hidden=!success;
    retryProgress.hidden=!success||!temporary;
    progressStatus.textContent=cleared
      ? t('进度已在另一页清除。重新运行并通过才会再记进度。','Progress was cleared in another tab. Run and pass again to record it.')
      :temporary
      ? t('进度未完整保存，仅本页可见。请重试或仅继续。','Progress not fully saved. Unsaved scores last only on this page. Retry or continue.')
      : t('进度已保存到本机。','Progress saved locally.');
    resultStatus.hidden=!success;
    saveNext.hidden=!success||!dirty;
    if(!success)return;
    if(newPass)next.dataset.proceed=next.textContent??'';
    const label=next.dataset.proceed??'';
    const regular=dirty||temporary||cleared?t('仅继续','Continue without saving')+' · '+label:label;
    next.textContent=regular;
    saveNext.textContent=temporary||cleared?t('仅保存代码','Save code only'):next.hidden?t('保存到本机','Save locally'):t('保存并继续','Save and continue');
    resultStatus.textContent=!conflict.hidden?t('测试通过 · 本机版已更新，请核对','Tests passed · Compare the latest draft'):
      dirty?t('测试通过 · 代码未保存','Tests passed · Code not saved'):t('测试通过 · 代码已保存','Tests passed · Code saved locally');
  }

  function updateDraft(text:string, restored=false) {
    const pending=text!==(committed??starter);
    get('start').hidden=!course;
    get('version').textContent=pending?t('当前为临时修改，可在下方放弃','Temporary edits · Discard below'):
      committed!==null?t('已载入本机稿，可在下方重置','Local draft · Reset below'):t('初始代码','Starter code');
    conflict.hidden=!deleted&&!diverged(committed,latest,text);
    get('conflict-note').textContent=deleted
      ? t('另一页已删除本机稿。可下载你的修改、放弃或重新保存。','The local draft was deleted in another tab. Download your edits, discard them or save again.')
      : t('另一页改过这份草稿。你的代码仍在编辑器中。','This draft changed in another tab. Your code is still in the editor.');
    get('accept').textContent=deleted?t('放弃修改','Discard edits'):t('使用本机版','Use latest');
    get('overwrite').textContent=deleted?t('重新保存','Save again'):t('确认覆盖','Overwrite');
    if(!conflict.hidden){
      get('latest').textContent=latest??t('本机草稿已删除','The local draft was deleted.');
      get('mine').textContent=text;
    }else{
      compare.open=false;
      get('latest').textContent=get('mine').textContent='';
    }
    discard.hidden=!pending||!conflict.hidden;
    const temporary=pending||deleted||(!conflict.hidden&&committed!==null);
    const retained=drafts.put(key,temporary?{text,base:committed,deleted}:null);
    saved.textContent=deleted?t('本机稿已删除，修改仍在本页。','Local draft deleted. Your edits are still here.'):
      !conflict.hidden?t('本机草稿已更新，请核对两版','Local draft changed. Compare both versions.'):
      !retained&&!temporary?t('未能清除标签页暂存，刷新可能恢复旧稿。','Unable to clear this tab’s draft. Reloading may restore older edits.'):
      !retained?t('暂存不可用，请手动保存。','Temporary storage unavailable. Save manually.'):
      pending?t('有未保存的修改','Unsaved edits'):
      committed===null?'':restored?t('已恢复本机草稿','Local draft restored'):t('已保存到本机','Saved locally');
    resultActions();
  }
  function checkDraft() {
    if(!key)return;
    try{latest=localStorage.getItem(key)}catch{return}
    if(latest===null&&committed!==null){
      if(read()===committed){
        drafts.put(key,null);
        if(!stdin.hidden)inputs.set(key,input.value);
        open(true);
        saved.textContent=t('另一页已删除本机稿，已恢复初始代码。','Draft deleted in another tab. Starter code restored.');
        return;
      }
      committed=null;
      deleted=true;
    }
    if(latest!==null)deleted=false;
    if(read()===latest)committed=latest;
    updateDraft(read());
  }

  function upgrade() {
    return loading ??= import('./enhanced').then(async ({enhance}) => {
      // Never replace an active text field during input or an IME composition.
      if (document.activeElement === native) {
        await new Promise<void>(resolve => native.addEventListener('blur', () => resolve(), {once:true}));
      }
      const container = document.createElement('div');
      const instance = enhance(container, native.getAttribute('aria-label')!, edited);
      instance.load(native.value, language(), native.selectionStart, native.selectionEnd);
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
    const back = get<HTMLAnchorElement>('course');
    back.hidden = !course;
    if (course) {
      const position = course.steps.findIndex(step=>step.id===task.value);
      const count = course.steps.filter(step=>coursePasses.has(language()+':'+step.id)).length;
      back.href = routes+'#'+course.id;
      back.textContent = '← '+course.name+' · '+(position+1)+'/'+course.steps.length;
      const temporary=course.steps.some(step=>pendingCourse.has(language()+':'+step.id));
      get('progress').textContent = t('本路线已通过 ','Passed on this path ')+count+'/'+course.steps.length+
        (temporary?t(' · 含本页暂存',' · Includes unsaved progress'):'');
    }
    const count = challenge ? completed.size + ' / ' + bank.length : passed.size + ' / ' + challenges.length;
    if (!course) get('progress').textContent = !(challenge ? pendingBank.size : pendingAI.size) ?
      t('本机已完成 ','Solved locally ') + count : t('本页已完成 ' + count, count + ' solved this visit');
    get('progress').hidden = task.value === 'scratch';
    for (const option of task.options) {
      const done = course?.steps.some(step=>step.id===option.value)
        ? coursePasses.has(language()+':'+option.value)
        : passed.has(option.value) || completed.has(option.value);
      const label = (done ? '✓ ' : '') + titles.get(option.value);
      if (option.text !== label) option.text = label;
    }
  }
  function edited() {
    next.hidden = true;
    if(lastCheck)lastCheck={kind:'stale'};
    if (challenge && state.textContent) results();
    if (worker) end(t('代码已修改，请重新运行。','Code changed. Run again.'));
    else if (state.textContent) {
      state.dataset.status='idle';
      state.textContent=t('上次运行的结果已过期。代码已修改，请重新运行。','Previous run is out of date. Code changed. Run again.');
    }
    updateDraft(read());
  }
  let key = '', starter = '', target = '', worker: Run | null = null, timer = 0;
  // Only the public sample can be reconstructed. Never serialize console output.
  type Check = {kind:'sample'|'line'|'extra'|'pass'|'preview'|'error'|'stale'; index?:number};
  let lastCheck: Check | undefined;
  function lineMessage(i:number,actual?:string) {
    const lines=actual?.split('\n'), expected=target.split('\n');
    const line=String(i+1);
    const note=challenge && i<expected.length ? t('第 '+line+' 组用例未通过。','Case '+line+' failed.') :
      i>=expected.length ? t('第 '+line+' 行是多余的输出。','Extra output on line '+line+'.') :
      lines && (!actual || i>=lines.length) ? t('缺少第 '+line+' 行。','Missing output on line '+line+'.') :
      t('第 '+line+' 行与目标不同。','Line '+line+' differs from the target.');
    const exercise=challenges.find(ex=>ex.id===task.value);
    const tip=exercise && actual===exercise.initial ? '\n'+(practiceHint(exercise.id,zh) ?? (solo?'':exercise.feedback)) : '';
    return note+'\n'+t('预期','Expected')+'  '+(expected[i]??'—')+
      (lines?'\n'+t('实际','Received')+'  '+(lines[i]?.slice(0,100)||'—'):'')+tip;
  }
  document.addEventListener('click',event=>{
    if (!languageLink(event) || worker || !lastCheck || !target) return;
    const {top,bottom}=get('result').getBoundingClientRect();
    passStudyState('lab-check',{key,check:lastCheck,visible:top<innerHeight-70 && bottom>100});
  });
  function restoreCheck() {
    const previous=takeStudyState<{key:string;check:Check;visible:boolean}>('lab-check');
    if (!previous?.check || previous.key!==key || !target) return;
    const check=previous.check;
    const exercise=challenges.find(ex=>ex.id===task.value);
    const i=check.index ?? -1;
    const initial=check.kind==='sample' && exercise && read()===starter ? exercise.initial : undefined;
    const extra=exercise?.checks[i];
    let message='';
    switch(check.kind){
      case 'sample':
      case 'line':
        if(!Number.isInteger(i)||i<0||i>target.split('\n').length)return;
        message=lineMessage(i,initial);
        break;
      case 'extra':
        if(!extra)return;
        message=t('追加输入 '+(i+1)+' 的输出有误。','Extra input '+(i+1)+' failed.')+
          '\n'+extra.call+'\n'+t('预期','Expected')+'  '+extra.target.replaceAll('\n',' ↵ ');
        break;
      case 'pass': message=t('上次运行已通过。','The previous run passed.'); break;
      case 'preview': message=t('参考解输出正确，练习进度保持不变。','Reference output matches. Progress unchanged.'); break;
      case 'error': message=t('上次运行出错。请重新运行查看详情。','The previous run failed. Run again for details.'); break;
      case 'stale': message=t('代码已修改，上次结果已过期。请重新运行。','Code changed. The previous result is out of date. Run again.'); break;
      default: return;
    }
    lastCheck=check;
    output.textContent=initial ?? t('仅保留上次判题信息，需重新运行查看输出。','Only the previous check is shown. Run again to see output.');
    state.textContent=message;
    state.dataset.status=['sample','line','extra'].includes(check.kind)?'miss':'idle';
    if(previous.visible) requestAnimationFrame(()=>{
      if(lastCheck===check)get('result').scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function fromHash() {
    const [id,language] = location.hash.slice(1).split('/');
    task.value = titles.has(id) ? id : tasks[0].id;
    mode.value = language === 'python' ? 'py' : ['ts','java','py'].includes(language) ? language : 'js';
  }
  function end(message = '', error = false) {
    lastCheck=error ? {kind:'error'} : undefined;
    window.clearTimeout(timer);
    worker?.terminate();
    worker = null;
    next.hidden = true;
    retryProgress.hidden = progressStatus.hidden = saveNext.hidden = resultStatus.hidden = true;
    run.hidden = false;
    run.disabled = false;
    demo.disabled = false;
    stop.hidden = true;
    state.textContent = message;
    state.dataset.status = error ? 'error':'idle';
  }
  function finish(message: string, error = false) {
    end(message, error);
    if (challenge && !course && !window.matchMedia('(max-width:820px)').matches) return;
    // Keep the stop button within reach until the worker has actually finished.
    requestAnimationFrame(() => {
      if (state.textContent !== message) return;
      const consolePane = output.closest<HTMLElement>('.lab-out')!;
      const rect = consolePane.getBoundingClientRect();
      if (rect.top < 120 || rect.bottom > innerHeight) consolePane.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function runCode(preview=false) {
    if (worker || (solo && preview)) return;
    const exercise = !challenge ? challenges.find(q=>q.id===task.value) : undefined;
    const checks = exercise && (language()==='js' || language()==='ts') ? exercise.checks : [];
    const source = preview ? get('reference').textContent : read();
    if (source === null || (preview && !source)) return;
    lastCheck=undefined;
    results();
    if (source.length > 48000) {
      output.textContent = '';
      return finish(t('代码超过 48,000 个字符，请缩短后再运行。','Shorten the code to 48,000 characters or fewer.'), true);
    }
    output.textContent = '';
    state.textContent = t('正在准备运行环境…','Preparing the runtime…');
    state.dataset.status = 'idle';
    next.hidden = true;
    retryProgress.hidden = progressStatus.hidden = saveNext.hidden = resultStatus.hidden = true;
    demo.disabled = true;
    run.hidden = true;
    stop.hidden = false;
    try {
      const timedOut = () => finish(t('运行超过 2 秒，已停止。','Stopped after two seconds.'),true);
      timer = window.setTimeout(() => finish(t('运行环境加载超时。代码还在，检查网络后再点运行。','Runtime load timed out. Your code is still here. Check your connection and press Run again.'),true),60000);
      const code = challenge ? withTests(source, challenge, language()) : source;
      const w = start(language(), code, stdin.hidden ? '' : input.value, (data: Reply) => {
        if (worker !== w) return;
        if (data.retrying) {
          state.textContent = t('运行文件下载中断，正在重试一次…','Download interrupted. Retrying once…');
          return;
        }
        if (data.loaded) {
          state.textContent = t('正在准备运行文件 ','Preparing runtime files ') + data.loaded + ' / ' + data.total;
          return;
        }
        if (data.setupFailed) return finish(t('运行文件加载失败。代码还在编辑器里，检查网络后再点运行，不用刷新。','Runtime files unavailable. Your code is still here. Check your connection and press Run again without reloading.'),true);
        if (data.unsupported) return finish(t('此浏览器无法加载该 WebAssembly 运行环境，请更新浏览器。','Update your browser to run this WebAssembly module.'),true);
        if (data.compiling) {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => finish(t('编译超时，已停止。','Compilation timed out.'),true),30000);
          state.textContent = t('正在编译 Java…','Compiling Java…');
          return;
        }
        if (data.running) {
          window.clearTimeout(timer);
          state.textContent = t('运行中…','Running…');
          timer = window.setTimeout(timedOut,2100);
          return;
        }
        output.textContent = [data.output,data.error,data.stack].filter(Boolean).join('\n') ||
          t('程序没有输出。','The program produced no output.');
        if (data.timeout) return timedOut();
        if (data.error && data.failedCall) {
          const call = checks[data.failedCall-1]?.call;
          return finish(t('示例正确，追加调用出错。请在最外层定义 solve，在函数内打印结果。',
            'The sample matched but an extra call failed. Define solve at the top level and print inside the function.') +
            '\n' + call, true);
        }
        if (data.error) return finish(t('运行出错，请查看控制台。','Check the error above.'), true);
        if (data.truncated) return finish(t('输出过长，已截断。','Output truncated.'), true);
        const actual = (data.output ?? '').replace(/\r\n/g,'\n').trim();
        if (challenge) results(actual.split('\n'));
        const elapsed = ' · ' + data.elapsed + ' ms';
        if (!target) return finish(t('运行完成','Done') + elapsed);
        if (actual !== target) {
          const lines = actual.split('\n'), expected = target.split('\n');
          let i = 0;
          while (lines[i] === expected[i]) i++;
          finish(lineMessage(i,actual));
          lastCheck={kind:source===starter && actual===exercise?.initial?'sample':'line',index:i};
          state.dataset.status = 'miss';
          return;
        }
        const miss = failedCheck(checks,data.checks);
        if (miss>=0) {
          const check = checks[miss];
          finish(t('示例已通过，追加输入 '+(miss+1)+' 的输出有误。','Sample passed. Extra input '+(miss+1)+' failed.') +
            '\n'+check.call+'\n'+t('预期','Expected')+'  '+check.target.replaceAll('\n',' ↵ ') +
            '\n'+t('实际','Received')+'  '+(data.checks?.[miss]?.trim().slice(0,140).replaceAll('\n',' ↵ ') || '—'));
          lastCheck={kind:'extra',index:miss};
          state.dataset.status = 'miss';
          return;
        }
        const report = (checks.length ? t(' · 3 组通过',' · 3 cases passed') : '') + elapsed;
        if (preview) {
          finish(t('参考解输出正确，练习进度保持不变。','Reference output matches. Progress unchanged.') + report);
          state.dataset.status = 'preview';
          lastCheck={kind:'preview'};
          return;
        }
        recordPass();
        finish((challenge ? t('全部用例通过','All cases passed') : t('已达到目标输出','Output matches')) + report);
        state.dataset.status = 'pass';
        lastCheck={kind:'pass'};
        const upcoming = remaining();
        if (course) {
          rememberLanguage(language());
          next.hidden = false;
          next.title = '';
          next.textContent = upcoming ? t('下一步 · ','Next · ')+upcoming.title+' →'
            : course.name+t('已完成，查看下一站',' complete · See what’s next')+' →';
          resultActions(true);
          return;
        }
        if (!challenge && !upcoming) {
          next.hidden = false;
          next.title = '';
          next.textContent = t('AI 专项已全部通过 · 查看路线和下一站','AI practice complete · Review progress and next steps')+' →';
          resultActions(true);
          return;
        }
        next.hidden = !upcoming;
        next.textContent = !challenge && upcoming
          ? t('下一道未完成的练习','Next unsolved exercise') + ' · ' + upcoming.title + ' →'
          : t('下一道未完成的练习','Next unsolved exercise') + ' →';
        next.title = challenge && matchesProblem(challenge,options)
          ? t('继续当前筛选中的未完成题目','Continue with unsolved problems in this selection') : '';
        resultActions(true);
      }, checks.length ? {target, calls:checks.map(check=>check.call)} : undefined);
      worker = w;
    } catch { finish(t('当前浏览器无法启动运行器。','Could not start the browser worker.'), true); }
  }
  function open(reset=false) {
    end();
    if (key && !reset) {
      if (!stdin.hidden) inputs.set(key,input.value);
    }
    const lang = language();
    const nativeMode = lang === 'py' || lang === 'java';
    challenge = bank.find(p => p.id === task.value);
    course = guided && (lang==='java'||lang==='py')
      ? courses.find(path=>path.id===(lang==='java'?'java':'coding') && path.steps.some(s=>s.id===task.value))
      : undefined;
    const step = course?.steps.find(s=>s.id===task.value);
    const sample = challenge?.examples[0];
    get('sample').hidden = !sample;
    get('sample-input').textContent = sample ? args(sample) : '';
    get('sample-output').textContent = sample ? String(sample[1]) : '';
    const scratch = task.value === 'scratch';
    const exercise = exercises(zh,lang==='ts').find(ex=>ex.id===task.value);
    const alternative = nativeMode && exercise ? port(exercise.id, lang, zh) : undefined;
    key = 'sakura:code:v1:' + task.value + ':' + mode.value + track;
    starter = challenge ? template(challenge, lang) : alternative?.code ?? exercise!.code;
    if (step?.starter && !solo) {
      starter = starter.replace('return 0;', step.starter.replaceAll('\n','\n        '));
    }
    get('lesson').hidden = !step;
    get('coach').textContent = step?.starter && solo
      ? t('保留 solve 的函数头，自己写函数体，替换原来的占位返回值。不会写时先读配套文章。','Keep the solve signature and replace the placeholder return with your own function body. Use the reading if you get stuck.')
      : step?.task ?? '';
    get('explain').textContent = step?.check ?? '';
    get('lesson').querySelector('details')!.open = false;
    target = challenge ? challenge.examples.map(ex=>ex[1]).join('\n') : exercise!.target;
    const suffix = lang === 'js' ? '' : '/' + lang;
    get<HTMLAnchorElement>('ai').href = '#cosine' + suffix;
    get<HTMLAnchorElement>('free').href = '#scratch' + suffix;
    const filters = new URLSearchParams(options);
    filters.delete('path');
    filters.delete('q');
    filters.set('lang',lang);
    get<HTMLAnchorElement>('bank').href = (zh?'/zh':'') + '/ai/lab/algorithms/?' + filters;
    for (const tab of ['ai','bank','free']) {
      if (tab === (challenge ? 'bank' : scratch ? 'free' : 'ai')) get(tab).setAttribute('aria-current','page');
      else get(tab).removeAttribute('aria-current');
    }
    stdin.hidden = !scratch || !nativeMode;
    get('save').textContent=stdin.hidden?t('保存到本机','Save locally'):t('仅保存代码','Save code only');
    stdin.open = !stdin.hidden && !!inputs.get(key);
    input.value = inputs.get(key) ?? '';
    get('input-title').textContent = lang === 'py' ? t('标准输入 · 每行一次 input()','Standard input · one line per input()') :
      t('main 参数 · 用空格分隔','Arguments to main · separate with spaces');
    get('notice').hidden = !nativeMode;
    get('notice').textContent = lang === 'py' ? t('Python 3.15 · 首次运行下载约 5 MB','Python 3.15 · first run downloads about 5 MB') :
      t('Java · 首次运行约 4 MB · 部分 JDK 类库','Java · about 4 MB on first run · partial JDK');
    get('meta').hidden = scratch;
    get('meta').textContent = challenge ? [challenge.category,challenge.difficulty,challenge.time].join('  ·  ') : exercise?.stage ?? '';
    get('goal').hidden = !exercise?.goal && !step;
    get('goal').textContent = step?.title ?? exercise?.goal ?? '';
    get('all').hidden = !!challenge || scratch;
    reference.open = false;
    reference.hidden = solo || scratch;
    demo.hidden = solo || !exercise?.target;
    get('complexity').hidden = !challenge;
    get('walk-title').textContent = challenge ? t('样例推演','Walkthrough') : t('再试一个边界','Try a boundary case');
    get('copy-status').textContent = '';
    get<HTMLButtonElement>('copy').disabled = true;
    get('reference').textContent = '';
    get('examples').hidden = !challenge;
    get('target-label').hidden = get('target').hidden = !!challenge;
    results();
    latest = null;
    try { latest = localStorage.getItem(key); } catch {}
    let temporary=reset?undefined:drafts.get(key);
    if(temporary&&latest===null&&temporary.text===temporary.base)temporary=undefined;
    deleted=!!temporary&&latest===null&&(temporary.deleted===true||temporary.base!==null);
    const source=temporary?.text??latest??starter;
    committed=!deleted&&temporary&&source!==latest?temporary.base:latest;
    if (step && source !== starter && !(solo && step.starter)) {
      get('coach').textContent = t('这里已有你的代码。下方说明对应初始版本。','This editor contains your previous work. The instructions describe the starter. ')+step.task;
    }
    const basics=get<HTMLAnchorElement>('basics');
    basics.hidden=!exercise?.target;
    if (!basics.hidden) {
      const javascript=lang==='js'||lang==='ts';
      basics.href=(zh?'/zh':'')+'/blog/'+(javascript?'js-data-first':'set-and-position')+'/';
      basics.textContent=t('补一课 · ','Basics · ')+(javascript?t('数组、集合与判断','Arrays, sets and conditions'):t('集合与下标','Sets and positions'))+' ↗';
    }
    article.hidden = !exercise?.article && !step?.topic;
    if (step?.topic) {
      article.href=(zh?'/zh/':'/')+step.topic;
      article.textContent=t('配套阅读','Read')+' · '+step.article+' ↗';
    } else if (exercise?.article) {
      article.href = (zh ? '/zh' : '') + '/blog/' + exercise.article + '/' + (exercise.article==='ai-search-to-answer'?'#retrieval':'');
      article.textContent = t('配套阅读','Read') + ' · ' + task.selectedOptions[0].dataset.reading + ' ↗';
      article.title = t('在新标签页阅读配套文章','Open the article in a new tab');
    } else article.removeAttribute('href');
    if(solo) for(const a of [basics,article]){
      if(a.hidden)continue;
      const url=new URL(a.href);
      url.searchParams.set('study','solo');
      a.href=url.href;
    }
    let prompt = exercise?.prompt ?? '';
    if(exercise?.id==='cosine') prompt=t('a 的两个分量为 6 和 8。保持方向不变，让 b 的长度恰好为 5。先画出直角三角形，再试着让程序验证。','Vector a has components 6 and 8. Give b the same direction and length 5. Sketch the triangle before checking it in code.');
    if(exercise?.id==='softmax') prompt=t('初始温度是 1。把温度减半，再观察候选之间的概率差距。','Start at temperature 1. Halve it and compare the gaps between the probabilities.');
    if (challenge) prompt = challenge.text + ' ' +
      t('请补全 solve 函数并返回整数。点击运行即可检查表中全部用例。','Complete solve and return an integer. Run checks every case in the table.');
    if (scratch && nativeMode) prompt = lang === 'py'
      ? t('用 print 输出。需要 input() 时，在编辑器下方展开标准输入，每行填一个值。','Use print for output. For input(), expand Standard input below the editor and enter one value per line.')
      : t('编写含 main 方法的类，用 System.out.println 输出。可在下方填写 args 参数，当前类库不含 Scanner。','Write a class with a main method and use System.out.println. Supply args below the editor. Scanner is unavailable.');
    if (lang === 'java') prompt = prompt.replace('[3, 4]', '{3, 4}');
    get('prompt').textContent = prompt;
    const checks = !nativeMode && exercise ? exercise.checks : [];
    const extra = get<HTMLDetailsElement>('checks');
    extra.hidden = !checks.length;
    extra.open = false;
    get('check-list').textContent = checks.map(check=>check.call+'\n→ '+check.target.replaceAll('\n',' ↵ ')).join('\n\n');
    const rule = challenge?.rule ?? (exercise?.target ?
      t('验收输出','Expected output') + '  ' + exercise.target.replaceAll('\n',' ↵ ') : '');
    get('rule').hidden = !rule;
    get('rule').textContent = checks.length ? rule + ' · ' +
      t('保留 solve 和末尾的示例调用。在函数内用 console.log 输出。示例通过后，系统会换两组输入再调用 solve。',
        'Keep solve and the sample call at the end. Print inside solve with console.log. Once the sample passes, we call solve with two more inputs.') : rule;
    const current = challenge;
    const related = current ? current.query && bank.find(p=>current.stage
      ? p.id === current.query : p.stage && p.query === current.id)
      : exercise?.target && challenges[challenges.findIndex(ex=>ex.id===exercise.id)+1];
    get('related').hidden = !!course || !related;
    if (related) {
      get('path').textContent = !current ? t('下一题','Next') :
        current.stage ? t('单项练习','Practise the core skill') : t('综合练习','Apply this skill');
      const link = get<HTMLAnchorElement>('practice');
      link.href = '#' + related.id + suffix;
      link.textContent = related.title;
    }
    get('target').textContent = target;
    get('expected').hidden = !target;
    get('hint').textContent = step?.check ?? practiceHint(task.value, zh) ?? challenge?.guide ?? alternative?.hint ?? exercise?.hint ?? '';
    get<HTMLDetailsElement>('help').open = false;
    output.textContent = t('运行代码，在此查看输出。','Run your code to see its output.');
    progress();
    root.querySelector<HTMLElement>('.lab-material')!.scrollTop = 0;
    if (editor) editor.load(source, lang);
    else {
      native.value = source;
      native.setSelectionRange(0, 0);
      native.scrollTop = 0;
    }
    updateDraft(source,true);
  }
  reference.ontoggle = async () => {
    if (solo || !reference.open) return;
    const before = key;
    get('reference-title').textContent = mode.selectedOptions[0].text + t(' 参考代码',' reference code');
    const steps = challenge?.steps ?? [get('hint').textContent ?? ''];
    get('steps').replaceChildren(...steps.map(step => {
      const item = document.createElement('li');
      item.textContent = step;
      return item;
    }));
    if (!challenge) {
      const lang = language();
      const exercise = exercises(zh,lang==='ts',true).find(ex=>ex.id===task.value);
      if (!exercise?.target) return;
      get('walk').textContent = exercise.boundary;
      get('language-note').textContent = t('试跑只展示结果，不覆盖草稿，也不计入通过进度。','A preview leaves your draft and progress unchanged.');
      get('reference').textContent = lang==='py' || lang==='java' ? port(exercise.id,lang,zh,true).code : exercise.code;
      get<HTMLButtonElement>('copy').disabled = false;
      return;
    }
    const example = challenge.examples[0];
    get('walk').textContent = [
      'solve(' + args(example) + ')',
      challenge.stage ? t('中间序列 ','Intermediate sequence ') + JSON.stringify(challenge.trace) : '',
      challenge.worked, t('返回 ','Return ') + example[1]
    ].filter(Boolean).join('\n');
    get('time').textContent = challenge.time;
    get('space').textContent = challenge.space;
    get('why').textContent = challenge.reason;
    get('language-note').textContent = '';
    get<HTMLButtonElement>('copy').disabled = true;
    try {
      const {solution, usage} = await import('./solutions');
      if (key !== before || !challenge) return;
      const code = solution(challenge, language());
      get('reference').textContent = code;
      get('language-note').textContent = usage(challenge, language(), code, zh);
      get<HTMLButtonElement>('copy').disabled = false;
    } catch {
      if (key === before) get('reference').textContent = t('加载失败，请重新展开。','Close and reopen to retry.');
    }
  };
  get('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(get('reference').textContent!);
      get('copy-status').textContent = t('已复制','Copied');
    } catch { get('copy-status').textContent = t('请选中下方代码复制。','Select the code below to copy it.'); }
  };
  run.onclick = () => runCode();
  demo.onclick = () => runCode(true);
  stop.onclick = () => end(t('已手动停止。','Stopped.'));
  get('complete').onclick = async () => {
    if (!editor) { native.blur(); await upgrade(); }
    if (editor) await editor.complete();
    else native.focus();
  };
  get('back').onclick = () => {
    if(landscape.matches) get('go-code').click();
    else get('editor').closest('.lab-pane')?.scrollIntoView({block:'start'});
    mode.focus({preventScroll:true});
  };
  get('clear').onclick = () => {output.textContent='';if (!worker) { end(); results(); }};
  function revealConflict() {
    compare.open=true;
    compare.querySelector('summary')!.focus({preventScroll:true});
    conflict.scrollIntoView({block:'start'});
  }
  async function persist(action:'save'|'next'|'overwrite'|'reset') {
    const source=read(),current=key;
    const base=action==='overwrite'?latest:committed;
    if(action==='overwrite'&&!confirm(deleted?t('将当前修改重新保存到本机？','Save these edits locally again?'):t('用当前代码覆盖刚才对比的本机版？','Overwrite the local version you just compared?')))return;
    if(action==='reset'&&!confirm(t('恢复初始代码并清除此练习当前语言的本机草稿？','Restore the starter code and delete the local draft for this exercise and language?')))return;
    try{
      await withDraftLock(current,()=>{
        if(key!==current||source!==read())return;
        latest=localStorage.getItem(key);
        if((deleted&&action!=='overwrite')||diverged(base,latest,source)){
          checkDraft();
          if(!conflict.hidden)revealConflict();
          return;
        }
        if(action==='reset'){
          removeDraft(key);
          drafts.put(key,null);
          inputs.delete(key);
          open(true);
          return;
        }
        localStorage.setItem(key,source);
        setDraftPath(key,course?.id);
        committed=latest=source;
        deleted=false;
        if(!solo)try{
          localStorage.setItem('desk-last-draft',JSON.stringify({id:task.value,mode:mode.value,when:Date.now()/1000}));
        }catch{ /* Last-used shortcut is optional. */ }
        updateDraft(source);
        if(action==='next'&&!next.hidden&&!pendingPass()&&!progressCleared())advance();
      });
    }catch{
      saved.textContent=t('浏览器未允许保存。','Storage unavailable.');
      if(!resultStatus.hidden)resultStatus.textContent=t('未保存，请复制代码后再继续。','Not saved. Copy your code before continuing.');
    }
  }
  get('save').onclick=()=>persist('save');
  saveNext.onclick=()=>persist('next');
  get('reset').onclick=()=>persist('reset');
  get('overwrite').onclick=()=>persist('overwrite');
  get('download').onclick=()=>downloadDraft(read(),task.value,language(),solo);
  discard.onclick=get('accept').onclick=()=>{
    if(!confirm(t('放弃当前修改，恢复本机版或初始代码？','Discard these edits and use the latest draft or starter?')))return;
    drafts.put(key,null);
    open(true);
  };
  function select() {
    history.replaceState(history.state, '', '#' + task.value + (mode.value === 'js' ? '' : '/' + mode.value));
    open();
  }
  task.onchange = select;
  mode.onchange = () => {
    rememberLanguage(language());
    select();
  };
  function remaining() {
    if (course) {
      const steps = course.steps;
      const start = steps.findIndex(s=>s.id===task.value)+1;
      return [...steps.slice(start), ...steps.slice(0,start)].find(s=>!coursePasses.has(language()+':'+s.id));
    }
    const items = challenge ? (selection.includes(challenge) ? selection : bank) : challenges;
    const done = challenge ? completed : passed;
    const start = items.findIndex(ex=>ex.id===task.value) + 1;
    return [...items.slice(start), ...items.slice(0,start)].find(ex => !done.has(ex.id));
  }
  function advance() {
    const upcoming = remaining();
    rememberProgress();
    if (!upcoming) {
      if (course) location.assign(get<HTMLAnchorElement>('course').href);
      else if (!challenge) location.assign(get<HTMLAnchorElement>('all').href);
      return;
    }
    task.value = upcoming.id;
    select();
    task.focus({preventScroll:true});
    task.closest('.lab-brief')?.scrollIntoView({block:'start',behavior:'instant'});
  }
  next.onclick=advance;
  native.oninput = edited;
  input.oninput = edited;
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
  const syncProgress = () => {
    completed = solved(progressKey+track);
    coursePasses = codeSteps(codeStepKey+track);
    passed = passedExercises(aiProgressKey+track);
    for(const [current,pending] of [[completed,pendingBank],[coursePasses,pendingCourse],[passed,pendingAI]]){
      for(const id of pending)if(current.has(id))pending.delete(id);else current.add(id);
    }
    progress();
    resultActions();
  };
  window.addEventListener('pageshow',syncProgress);
  window.addEventListener('pageshow',event=>{if(event.persisted)checkDraft()});
  window.addEventListener('storage',event => {
    if(!event.key||event.key===key)checkDraft();
    else if(event.newValue===null&&event.key.startsWith('sakura:code:v1:')){
      const draft=drafts.get(event.key);
      if(draft?.base!=null)drafts.put(event.key,draft.text===draft.base?null:{text:draft.text,base:null,deleted:true});
    }
    if (!event.key || event.key === codeStepKey+track || event.key === progressKey+track || event.key === aiProgressKey+track) syncProgress();
  });
  window.addEventListener('pagehide', () => { if (worker) end(); });
  fromHash();
  if(incoming && task.value==='scratch' && incoming.key==='sakura:code:v1:scratch:'+mode.value+track && typeof incoming.value==='string')
    inputs.set(incoming.key,incoming.value.slice(0,input.maxLength));
  open();
  root.querySelector<HTMLElement>('[data-lab-wait]')!.hidden=true;
  delete root.dataset.loading;
  updateJump();
  restoreCheck();
  const enhanceWhenReady = () => void upgrade();
  const network = (navigator as Navigator & {connection?: {saveData?: boolean, effectiveType?:string}}).connection;
  if (network?.saveData || network?.effectiveType?.endsWith('2g')) {
    get('basic').hidden = false;
  } else if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(enhanceWhenReady, {timeout:1200});
  } else window.setTimeout(enhanceWhenReady, 150);
}

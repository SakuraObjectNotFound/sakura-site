import type { Mode } from './problems';

const preference = 'sakura:ai-practice-language:v1';
let fallback: Mode | undefined;

export function practiceLanguage(initial:Mode = 'js'):Mode {
  try {
    const value = localStorage.getItem(preference);
    if (value==='java'||value==='ts'||value==='py'||value==='js') return value;
  } catch { /* Use this page only. */ }
  return fallback ?? initial;
}

export function rememberLanguage(value:string) {
  if (value!=='java' && value!=='py' && value!=='ts' && value!=='js') return;
  fallback = value;
  try { localStorage.setItem(preference,value); } catch { /* The picker still works. */ }
}

export function practiceHref(url:string, mode:Mode) {
  const task = url.split('#')[1];
  if (!task) return url;
  const base = url.split('#')[0]+'#'+task.split('/')[0];
  return base+(mode==='js'?'':'/'+mode);
}

// Match browser entries against the public catalogue. Never render local code,
// construct links from untrusted values or send a list of saved IDs.
const zh = document.documentElement.lang.startsWith('zh');
const count = (kind:string) => document.querySelector<HTMLElement>('[data-device-count="'+kind+'"]')!;
const lab = document.querySelector<HTMLAnchorElement>('[data-device-draft]')!;
const editor = lab.href;
const label = lab.querySelector('small')!;
const initial = label.textContent;
function readIds(key:string):Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(ids) ? ids : []);
  } catch { return new Set(); }
}
let version = 0;
async function updateActivity() {
  const current = ++version;
  lab.href = editor;
  label.textContent = initial;
  try {
    const done = readIds('sakura:algorithms:v1');
    const tools = readIds('sakura-toolbox-favorites');
    const games = readIds('sakura-arcade-favorites');
    const draft = JSON.parse(localStorage.getItem('desk-last-draft') || 'null');
    let directory:string[][] = [];
    if (draft || done.size || tools.size || games.size) {
      const response = await fetch('/discovery/' + (zh?'zh':'en') + '.json');
      if (!response.ok) return;
      directory = await response.json();
      if (current !== version) return;
    }
    const passed = directory.filter(([,href,kind]) => kind === 'problems' && href.endsWith('/py')
      && done.has(href.split('#')[1].split('/')[0])).length;
    const total = count('problems').dataset.total;
    count('problems').textContent = passed + ' / ' + total + (zh?' 已通过':' solved');
    for (const [kind,ids] of [['tools',tools],['games',games]] as const) {
      const total = directory.filter(([,href,k])=> k===kind && href.startsWith(kind === 'tools' ? 'tool/' : 'play/') && ids.has(href.split('#')[1] || href.split('/')[1])).length;
      count(kind).textContent = total + (zh?' 项收藏':' starred');
    }
    if (!draft || !['js','ts','java','py'].includes(draft.mode)) return;
    const task = directory.find(([,href,kind])=> kind==='problems' && href.startsWith('ai/lab/code/#'+draft.id+'/'));
    if (task && localStorage.getItem('sakura:code:v1:'+draft.id+':'+draft.mode) !== null) {
      lab.hash = draft.id+'/'+draft.mode;
      label.textContent = (zh?'草稿 · ':'Draft · ') + task[0] + ' · ' + draft.mode;
    }
  } catch { /* Navigation remains usable with storage or the catalogue unavailable. */ }
}
window.addEventListener('pageshow', updateActivity);
window.addEventListener('storage', event => {
  if (!event.key || ['sakura:algorithms:v1','sakura-toolbox-favorites','sakura-arcade-favorites','desk-last-draft'].includes(event.key)) void updateActivity();
});
export {};

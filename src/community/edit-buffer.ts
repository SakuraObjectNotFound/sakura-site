import { element } from './account';
import { guardInputs, updateWarning } from './leave-guard';

// Inline changes live only in this tab. Never send them through account broadcasts.
type Change = { title: string; body: string; revision: number; cursor: number };
const edits = new Map<number, Map<number, Change>>();
export function editBuffer(member: number) {
  let items = edits.get(member);
  if (!items) edits.set(member, items = new Map());
  return items;
}

export function guardEdits(root: HTMLElement, member: () => number | undefined, zh: boolean) {
  const t = (cn:string,en:string) => zh ? cn : en;
  guardInputs({
    label:t('未提交的修改','unsaved edits'),
    changed:()=>[...edits.values()].some(items=>items.size>0),
    clear:()=>edits.clear(),
  });
  let confirmed = false;
  let prompt: HTMLDialogElement | undefined;
  const logout = root.querySelector<HTMLButtonElement>('[data-community-logout]')!;
  logout.addEventListener('click', event => {
    const owner = member();
    if (confirmed || !owner) return;
    const items = editBuffer(owner);
    if (!items.size) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (prompt?.open) return;
    const dialog = document.createElement('dialog');
    prompt = dialog;
    dialog.className = 'edit-logout';
    dialog.setAttribute('aria-label', t('退出前检查修改','Review before signing out'));
    const note = element('p', t('尚有未提交的修改。选择保留后，只能在本页用原账号恢复。刷新或离开前请先复制。',
      'Unsaved edits can be restored here by the same account until you leave or reload. Copy them to keep a separate copy.'));
    dialog.append(note);
    const finish = () => {
      dialog.close();
      if (member() !== owner) return;
      confirmed = true;
      try { logout.click(); } finally { confirmed = false; }
    };
    function action(label:string, work:()=>void) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.onclick = work;
      dialog.append(button);
    }
    action(t('继续编辑','Keep editing'),()=>dialog.close());
    action(t('本页保留并退出','Keep on page and sign out'),finish);
    action(t('复制后退出','Copy and sign out'),async()=>{
      if (member() !== owner) return;
      const value = [...items].map(([id,x])=>['#'+id,x.title,x.body].filter(Boolean).join('\n')).join('\n\n');
      try {
        await navigator.clipboard.writeText(value);
        if (dialog.open && member()===owner) finish();
      } catch {
        if (!dialog.open || member()!==owner) return;
        note.textContent=t('复制失败，仍未退出。请手动复制。','Copy failed. You are still signed in. Copy manually.');
        const area = document.createElement('textarea');
        area.readOnly=true;
        area.value=value;
        dialog.append(area);
        area.select();
      }
    });
    action(t('放弃修改并退出','Discard and sign out'),()=>{
      if (member()!==owner || !confirm(t('永久放弃本页的修改？','Discard these edits permanently?'))) return;
      items.clear();
      updateWarning();
      finish();
    });
    dialog.onclose=()=>dialog.remove();
    root.append(dialog);
    dialog.showModal();
  }, true);
  return () => { prompt?.close(); prompt?.remove(); };
}

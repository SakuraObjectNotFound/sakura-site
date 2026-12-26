import { changeGuest, guestProfile } from '../community/guest-reader';
const zh = document.documentElement.lang.startsWith('zh');
const status = document.querySelector<HTMLElement>('[data-storage-status]')!;
const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('sakura-reader') : null;
const draftKey = 'community-drafts-disabled';
const failed = () => {
  status.textContent = zh ? '请检查浏览器是否允许本站使用存储。' : 'Check that this browser allows site storage.';
};
function clearDrafts() {
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith('community-draft:')) localStorage.removeItem(key);
  }
}
for (const toggle of document.querySelectorAll<HTMLButtonElement>('[data-setting]')) {
  const timer = toggle.dataset.setting === 'time';
  const erase = document.querySelector<HTMLButtonElement>('[data-erase="' + toggle.dataset.setting + '"]')!;
  toggle.setAttribute('aria-label', toggle.closest('.setting')!.querySelector('h3')!.textContent!);
  let enabled = false;
  async function refresh() {
    try {
      enabled = timer ? (await guestProfile()).tracking : localStorage.getItem(draftKey) !== '1';
      toggle.setAttribute('aria-pressed', String(enabled));
      toggle.textContent = zh ? (enabled ? '已开启' : '已关闭') : (enabled ? 'On' : 'Off');
      erase.disabled = toggle.disabled = false;
    } catch {
      toggle.textContent = zh ? '不可用' : 'Unavailable';
      failed();
    }
  }
  async function apply(clear: boolean) {
    if (clear && !confirm(erase.textContent + '?')) return;
    status.textContent = '';
    erase.disabled = toggle.disabled = true;
    try {
      if (timer) {
        await changeGuest(clear ? { action: 'clear' } : { action: 'tracking', enabled: !enabled });
        if (clear || enabled) {
          try { sessionStorage.removeItem('desk-reading-position'); } catch {}
        }
        channel?.postMessage({ member: 0 });
      } else if (clear) clearDrafts();
      else localStorage.setItem(draftKey, enabled ? '1' : '0');
      status.textContent = clear ? (zh ? '已清除。' : 'Cleared.') : (zh ? '已保存设置。' : 'Settings saved.');
    } catch { failed(); }
    await refresh();
  }
  toggle.onclick = () => void apply(false);
  erase.onclick = () => void apply(true);
  if (timer) channel?.addEventListener('message', () => void refresh());
  else window.addEventListener('storage', event => { if (event.key === draftKey) void refresh(); });
  window.addEventListener('pageshow', () => void refresh());
  void refresh();
}

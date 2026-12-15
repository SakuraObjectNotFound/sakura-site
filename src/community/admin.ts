import { setupSakuraAdmin } from './sakura-admin';
import { api, canManage, element, errorText, refreshAccount, RequestError, watchAccount, type Account } from './account';
import { communityCopy } from './copy';

type Row = {
  id: number; name: string; moderator: number; delegated: number; suspended: number; version: number;
  contributions: number; invited: number; bound_invite?: number; reference: string; expires: number; issuer?: number;
  actor: number; target?: number; action: string; at: number;
};
type Batch = { items: Row[]; before?: number };
export function startAdmin() {
  const root = document.querySelector<HTMLElement>('[data-staff]')!;
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const copy = communityCopy[lang];
  const t = (a:string,b:string) => lang === 'zh' ? a : b;
  const get = <T extends HTMLElement = HTMLElement>(id:string) => root.querySelector<T>('#staff-' + id)!;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-view]'));
  const items = get('items'), msg = get('message'), more = get<HTMLButtonElement>('more');
  const search = get('search').querySelector('input')!, issued = get<HTMLInputElement>('issued');
  const generate = get<HTMLButtonElement>('create');
  const actions: Record<string,string> = {
    bind_invite:t('补发并绑定邀请码','Bind invitation'), unbind_invite:t('撤销补发邀请','Remove bound invitation'),
    grant:t('设为管理员','Grant admin access'), remove:t('撤销权限','Revoke role'),
    suspend:t('停用账号','Suspend'), restore:t('恢复账号','Restore'),
    invite:t('生成邀请码','Issue invite'), revoke_invite:t('撤销邀请码','Revoke invite'),
    resolve:t('处理举报','Resolve report'), edit:t('修改发言','Edit post'), delete:t('删除发言','Delete post'),
  };
  let user: Account | null = null;
  let view = '', term = '', generation = 0, cursor: number | undefined;
  const date = (n:number) => new Date(n * 1000).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en');
  const showSakura = setupSakuraAdmin(lang === 'zh');
  const owner = () => user?.moderator === 2;
  function clearSecret() {
    issued.value = '';
    get('ref').textContent = '';
    get('result').hidden = true;
  }
  function renderRow(row:Row) {
    const li = element('li');
    const label = element('div');
    const buttons = element('div');
    li.append(label, buttons);
    const action = (text:string, confirmText:string, route:string, body:object) => {
      const button = document.createElement('button');
      button.textContent = text;
      buttons.append(button);
      button.onclick = async () => {
        if (!confirm(confirmText)) return;
        const current = generation;
        button.disabled = true;
        try {
          await api('admin/' + route, body);
          if (current !== generation) return;
          clearSecret();
          await load();
        } catch (error) {
          if (current === generation) {
            button.disabled = false;
            await failed(error);
          }
        }
      };
    };
    if (view === 'invites') {
      label.append(element('strong', t('编号 ','Reference ') + row.reference.slice(0,8)),
        element('p', (row.issuer ? '#' + row.issuer + ' · ' : '') + t('到期 ','Expires ') + date(row.expires)));
      action(t('撤销','Revoke'), t('撤销这个未使用的邀请码？','Revoke this unused code?'), 'revoke', { reference:row.reference });
    } else if (view === 'log') {
      label.append(element('strong', '#' + row.actor + ' · ' + (actions[row.action] || row.action) +
        (row.target ? ' · #' + row.target : '')), element('p', date(row.at)));
    } else {
      const role = row.moderator === 2 ? copy.superAdmin : row.delegated ? copy.moderator : row.moderator ? copy.inviter : t('读者','Reader');
      label.append(element('strong', row.name + ' · #' + row.id),
        element('p', [role, row.suspended ? t('已停用','Suspended') : t('正常','Active'), row.contributions + t(' 条发言',' posts'),
          row.invited ? copy.invited : ''].filter(Boolean).join(' · ')));
      const add = (key:string) => {
        const note = key === 'bind_invite' ? t('系统生成一次性邀请码并立即绑定。用户刷新首页后即可使用 Sakura，不增加管理权限。','A random single-use code is applied immediately. The reader can use Sakura after reloading, without admin privileges.') :
          key === 'unbind_invite' ? t('移除补发的邀请身份。管理员仍有 Sakura 使用权。','Remove the assigned invitation. Administrators keep access to Sakura.') :
          key === 'grant' ? t('可管理普通用户、处理举报、删除普通用户发言和发码。','Allows member management, report handling, removal of reader posts and issuing codes.') :
          key === 'remove' ? t('此账号发放的未使用注册码会同时作废。','Unused registration codes issued by this member will also expire.') : '';
        action(actions[key], actions[key] + ' · ' + row.name + ' (#' + row.id + ')?\n' + note,
          'access', { id:row.id, action:key, version:row.version });
      };
      if (row.id !== user?.member && row.moderator !== 2) {
        if (owner() && !row.suspended) {
          if (!row.invited) add('bind_invite');
          else if (row.bound_invite) add('unbind_invite');
          if (!row.delegated) add('grant');
        }
        if (owner() && row.moderator) add('remove');
        if (!row.moderator) add(row.suspended ? 'restore' : 'suspend');
      }
    }
    items.append(li);
  }
  async function failed(error:unknown) {
    msg.textContent = errorText(error, copy);
    if (error instanceof RequestError && ['forbidden','login','stale'].includes(error.code)) {
      clearSecret();
      items.replaceChildren();
      get('tools').hidden = true;
      await refreshAccount(true);
    }
  }
  async function load(append = false) {
    if (!user?.moderator) return;
    const current = ++generation;
    msg.textContent = copy.loading;
    more.disabled = true;
    const query = new URLSearchParams();
    if (append && cursor) query.set('before', String(cursor));
    if (view === 'users' && term) query.set('q', term);
    if (!append) { more.hidden = true; items.replaceChildren(); }
    try {
      const page = await api<Batch>('admin/' + view + (query.size ? '?' + query : ''));
      if (generation !== current) return;
      page.items.forEach(renderRow);
      cursor = page.before;
      more.hidden = !cursor;
      msg.textContent = items.children.length ? '' : t('没有符合条件的记录。','No matching records.');
    } catch (error) {
      if (generation !== current) return;
      msg.textContent = errorText(error,copy);
      if (error instanceof RequestError && ['forbidden','login'].includes(error.code)) lock();
    } finally { if (current === generation) more.disabled = false; }
  }
  function select(next:string) {
    view = next;
    clearSecret();
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.view === view));
    get('search').hidden = view !== 'users';
    get('invite').hidden = view !== 'invites';
    void load();
  }
  function lock() {
    generation++;
    clearSecret();
    get('role').textContent = '';
    items.replaceChildren();
    get('tools').hidden = true;
    get('locked').hidden = false;
    term = search.value = '';
    user = null;
    showSakura(false);
  }
  watchAccount(account => {
    if (!account?.moderator) { msg.textContent = ''; lock(); return; }
    user = account;
    showSakura(owner());
    get('locked').hidden = true;
    get('tools').hidden = false;
    get('role').textContent = user.name + ' · ' + (owner() ? t('站长（超级管理员）', 'Site owner (super admin)') : canManage(user) ? copy.moderator : copy.inviter);
    get('forum').hidden = !canManage(user);
    for (const tab of tabs) tab.hidden = (tab.dataset.view === 'users' && !canManage(user)) || (tab.dataset.view === 'log' && !owner());
    select(canManage(user) ? 'users' : 'invites');
  });
  for (const tab of tabs) tab.onclick = () => select(tab.dataset.view!);
  get('refresh').onclick = () => void refreshAccount(true);
  get('search').querySelector('form')!.onsubmit = event => {
    event.preventDefault();
    term = search.value.trim();
    void load();
  };
  more.onclick = () => void load(true);
  generate.onclick = async () => {
    if (!get('result').hidden && !confirm(t('已保存刚才的邀请码？生成新码会覆盖当前显示。','Have you saved the current code? A new code will replace it on screen.'))) return;
    const current = generation;
    generate.disabled = true;
    try {
      const result = await api<{code:string;reference:string}>('invite',{});
      if (current !== generation) return;
      issued.value = result.code;
      get('ref').textContent = '#' + result.reference.slice(0,8);
      get('result').hidden = false;
      await load();
    } catch (error) { if (current === generation) await failed(error); }
    finally { generate.disabled = false; }
  };
  get('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(issued.value); msg.textContent = t('已复制邀请码。','Copied invite code.'); }
    catch { issued.select(); msg.textContent = t('邀请码已选中，请手动复制。','Code selected. Copy it manually.'); }
  };
  window.addEventListener('pagehide', lock);
}

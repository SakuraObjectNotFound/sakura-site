import { api, errorText, memberBadges, refreshAccount, updateAccount, watchAccount, type Account } from './account';
import { communityCopy } from './copy';

document.querySelectorAll<HTMLElement>('[data-community-auth]').forEach((root) => {
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const text = communityCopy[lang];
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>('[data-community-' + id + ']')!;
  const guest = find('guest');
  const login = find<HTMLFormElement>('login');
  const register = find<HTMLFormElement>('register');
  const activation = find<HTMLFormElement>('activate');
  const profile = find('account');
  const feedback = find('auth-feedback');
  const username = activation.elements.namedItem('username') as HTMLInputElement;

  function select(mode: 'login' | 'register' | 'activate') {
    login.hidden = mode !== 'login';
    register.hidden = mode !== 'register';
    activation.hidden = mode !== 'activate';
    find('login-tab').setAttribute('aria-pressed', String(mode === 'login'));
    find('register-tab').setAttribute('aria-pressed', String(mode === 'register'));
    feedback.textContent = '';
    if (mode !== 'activate') activation.reset();
  }

  const initial = root.dataset.accountPage && new URLSearchParams(location.search).get('view') === 'register'
    ? 'register' : 'login';
  select(initial);

  watchAccount((member) => {
    guest.hidden = Boolean(member);
    profile.hidden = !member;
    find('setup').hidden = !member?.setup;
    const admin = find('role');
    admin.hidden = !member?.moderator;
    admin.textContent = member?.moderator === 2 ? text.superAdmin : text.moderator;
    if (member) {
      select('login');
      const label = [text.signedIn, member.name].join(' ');
      find('user').replaceChildren(label, memberBadges(member, text));
      find('account-name').textContent = member.username ? '@' + member.username : '';
    }
  });

  find('login-tab').addEventListener('click', () => select('login'));
  find('register-tab').addEventListener('click', () => select('register'));
  find('setup').addEventListener('click', () => select(register.hidden ? 'register' : 'login'));
  activation.querySelector('[data-activation-cancel]')?.addEventListener('click', () => select('login'));

  function bind(form: HTMLFormElement, path: 'login' | 'register' | 'activate') {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
      button.disabled = true;
      feedback.textContent = '';
      try {
        const data = Object.fromEntries(new FormData(form));
        const member = await api<Account>(path, data);
        form.reset();
        if (member.activation) {
          select('activate');
          username.value = String(data.username);
          activation.querySelector('input[name=password]')?.focus();
          return;
        }
        updateAccount(member);
        root.dispatchEvent(new Event('community:signed-in', { bubbles: true }));
      } catch (error) {
        feedback.textContent = errorText(error, text);
      } finally {
        button.disabled = false;
      }
    });
  }

  bind(login, 'login');
  bind(register, 'register');
  bind(activation, 'activate');

  const logout = find<HTMLButtonElement>('logout');
  logout.addEventListener('click', async () => {
    logout.disabled = true;
    try {
      await api('logout', {});
      select('login');
      updateAccount(null);
      login.querySelector('input')?.focus();
    } catch (error) {
      feedback.textContent = errorText(error, text);
    } finally {
      logout.disabled = false;
    }
  });
  void refreshAccount();
});

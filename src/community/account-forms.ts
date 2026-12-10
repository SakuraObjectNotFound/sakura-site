import { api, contributionLevel, errorText, memberBadges, refreshAccount, updateAccount, watchAccount, type Account } from './account';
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
  const passwordFields = Array.from(root.querySelectorAll<HTMLElement>('[data-password-field]'), (field) => {
    const input = field.querySelector<HTMLInputElement>('input')!;
    const button = field.querySelector<HTMLButtonElement>('[data-password-toggle]')!;
    const reveal = (show: boolean) => {
      input.type = show ? 'text' : 'password';
      button.textContent = show ? text.hidePassword : text.showPassword;
    };
    button.addEventListener('click', () => reveal(input.type === 'password'));
    input.form?.addEventListener('reset', () => reveal(false));
    return { input, reveal };
  });

  function select(mode: 'login' | 'register' | 'activate') {
    login.hidden = mode !== 'login';
    register.hidden = mode !== 'register';
    activation.hidden = mode !== 'activate';
    find('login-tab').setAttribute('aria-pressed', String(mode === 'login'));
    find('register-tab').setAttribute('aria-pressed', String(mode === 'register'));
    feedback.textContent = '';
    passwordFields.forEach(({ input, reveal }) => { if (input.form?.hidden) reveal(false); });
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
      find('account-name').textContent = member.username ? '@' + member.username : '';
      if (root.dataset.accountPage) {
        const name = member.name || '';
        const count = member.contributions || 0;
        const level = contributionLevel(count);
        find('user').textContent = name;
        find('profile-avatar').textContent = Array.from(name)[0]?.toUpperCase() || '';
        find('profile-count').textContent = new Intl.NumberFormat(lang).format(count);
        find('profile-level').textContent = level + ' · ' + text.levels[level - 1];
        find('profile-member').textContent = member.invited ? text.invited : text.accountMember;
        find('profile-moderation').hidden = !member.moderator;
      } else {
        find('user').replaceChildren([text.signedIn, member.name].join(' '), memberBadges(member, text));
      }
    }
  });

  find('login-tab').addEventListener('click', () => select('login'));
  find('register-tab').addEventListener('click', () => select('register'));
  find('setup').addEventListener('click', () => select(register.hidden ? 'register' : 'login'));
  activation.querySelector('[data-activation-cancel]')?.addEventListener('click', () => select('login'));

  function bind(form: HTMLFormElement, path: 'login' | 'register' | 'activate') {
    const password = form.elements.namedItem(path === 'activate' ? 'new_password' : 'password') as HTMLInputElement;
    const confirmation = form.elements.namedItem('password_confirmation') as HTMLInputElement | null;
    function checkMatch() {
      if (!confirmation) return true;
      const matches = !confirmation.value || confirmation.value === password.value;
      confirmation.setCustomValidity(matches ? '' : text.passwordMismatch);
      return matches;
    }
    if (confirmation) {
      password.addEventListener('input', checkMatch);
      confirmation.addEventListener('input', checkMatch);
      form.addEventListener('reset', () => confirmation.setCustomValidity(''));
    }
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!checkMatch()) {
        confirmation?.reportValidity();
        return;
      }
      const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
      button.disabled = true;
      feedback.textContent = '';
      try {
        const fields = new FormData(form);
        fields.delete('password_confirmation');
        const data = Object.fromEntries(fields);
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

import { api, canManage, contributionLevel, errorText, memberBadges, updateAccount, watchAccount, type Account } from './account';
import { communityCopy } from './copy';

export function startAccountForms(root: HTMLElement) {
  const lang = root.dataset.lang === 'zh' ? 'zh' : 'en';
  const text = communityCopy[lang];
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>('[data-community-' + id + ']')!;
  const guest = find('guest');
  const login = find<HTMLFormElement>('login');
  const register = find<HTMLFormElement>('register');
  const registrationCheck = find('registration-check');
  const checkStatus = registrationCheck.querySelector('p')!;
  const retryConfig = find<HTMLButtonElement>('retry-config');
  const submitRegistration = register.querySelector<HTMLButtonElement>('button[type=submit]')!;
  let checking = 0;
  let ready = false;
  const activation = find<HTMLFormElement>('activate');
  const profile = find('account');
  const feedback = find('auth-feedback');
  const username = activation.elements.namedItem('username') as HTMLInputElement;
  const passwordFields = Array.from(root.querySelectorAll<HTMLElement>('[data-password-field]'), (field) => {
    const input = field.querySelector<HTMLInputElement>('input')!;
    const button = field.querySelector<HTMLButtonElement>('[data-password-toggle]')!;
    const reveal = (show: boolean) => {
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? text.hidePassword : text.showPassword);
      button.title = show ? text.hidePassword : text.showPassword;
    };
    button.addEventListener('click', () => reveal(input.type === 'password'));
    input.form?.addEventListener('reset', () => reveal(false));
    return { input, reveal };
  });

  const emailFields = [...root.querySelectorAll<HTMLElement>('[data-email-field]')];
  const emailInput = register.elements.namedItem('email') as HTMLInputElement | null;
  const emailCodeInput = register.elements.namedItem('email_code') as HTMLInputElement | null;
  const emailSend = root.querySelector<HTMLButtonElement>('[data-email-send]');
  const emailStatus = root.querySelector<HTMLElement>('[data-email-status]');
  const emailSection = root.querySelector<HTMLElement>('[data-community-email-section]');
  const emailCurrent = root.querySelector<HTMLElement>('[data-community-email-current]');
  const emailForm = root.querySelector<HTMLFormElement>('[data-community-email-form]');
  const accountEmailInput = emailForm?.elements.namedItem('email') as HTMLInputElement | null;
  const accountEmailCode = emailForm?.elements.namedItem('email_code') as HTMLInputElement | null;
  const accountEmailSend = root.querySelector<HTMLButtonElement>('[data-account-email-send]');
  const accountEmailStatus = root.querySelector<HTMLElement>('[data-account-email-status]');
  const nameForm = root.querySelector<HTMLFormElement>('[data-account-name-form]');
  const nameInput = nameForm?.elements.namedItem('name') as HTMLInputElement | null;
  const nameStatus = root.querySelector<HTMLElement>('[data-account-name-status]');
  const passwordForm = root.querySelector<HTMLFormElement>('[data-account-password-form]');
  const currentPasswordInput = passwordForm?.elements.namedItem('current_password') as HTMLInputElement | null;
  const newPasswordInput = passwordForm?.elements.namedItem('new_password') as HTMLInputElement | null;
  const confirmPasswordInput = passwordForm?.elements.namedItem('password_confirmation') as HTMLInputElement | null;
  const passwordStatus = root.querySelector<HTMLElement>('[data-account-password-status]');
  let emailTimer: number | undefined;
  let accountEmailTimer: number | undefined;

  const setEmailRequired = (required: boolean) => {
    emailFields.forEach((field) => {
      field.hidden = !required;
    });
    if (emailInput) emailInput.required = required;
    if (emailCodeInput) emailCodeInput.required = required;
    if (emailSection) emailSection.hidden = !required;
  };

  let configuration: Promise<void> | undefined;
  function loadConfiguration() {
    configuration ??= api<{ emailRequired: boolean }>('config')
      .then(config => {
        if (typeof config?.emailRequired !== 'boolean') throw new Error('Registration configuration unavailable');
        setEmailRequired(config.emailRequired);
        ready = true;
      })
      .catch(error => { configuration = undefined; throw error; });
    return configuration;
  }

  const startCountdown = () => {
    if (!emailSend) return;
    window.clearInterval(emailTimer);
    let seconds = 60;
    const tick = () => {
      if (!emailSend) return;
      emailSend.textContent = `${text.sendCode} (${seconds}s)`;
      if (seconds <= 0) {
        window.clearInterval(emailTimer);
        emailSend.disabled = false;
        emailSend.textContent = text.sendCode;
        return;
      }
      seconds--;
    };
    tick();
    emailTimer = window.setInterval(tick, 1000);
  };

  emailSend?.addEventListener('click', async () => {
    if (!emailInput || !emailSend) return;
    if (!emailInput.reportValidity()) return;
    emailSend.disabled = true;
    emailSend.textContent = text.sendingCode;
    if (emailStatus) emailStatus.textContent = '';
    try {
      await api('email/code', { email: emailInput.value.trim(), purpose: 'register', lang }, 15000);
      if (emailStatus) emailStatus.textContent = text.codeSent;
      startCountdown();
    } catch (error) {
      if (emailStatus) emailStatus.textContent = errorText(error, text);
      emailSend.disabled = false;
      emailSend.textContent = text.sendCode;
    }
  });

  register.addEventListener('reset', () => {
    window.clearInterval(emailTimer);
    if (emailSend) {
      emailSend.disabled = false;
      emailSend.textContent = text.sendCode;
    }
    if (emailStatus) emailStatus.textContent = '';
  });

  const startAccountCountdown = () => {
    if (!accountEmailSend) return;
    window.clearInterval(accountEmailTimer);
    let seconds = 60;
    const tick = () => {
      if (!accountEmailSend) return;
      accountEmailSend.textContent = `${text.sendCode} (${seconds}s)`;
      if (seconds <= 0) {
        window.clearInterval(accountEmailTimer);
        accountEmailSend.disabled = false;
        accountEmailSend.textContent = text.sendCode;
        return;
      }
      seconds--;
    };
    tick();
    accountEmailTimer = window.setInterval(tick, 1000);
  };

  accountEmailSend?.addEventListener('click', async () => {
    if (!accountEmailInput || !accountEmailSend) return;
    if (!accountEmailInput.reportValidity()) return;
    accountEmailSend.disabled = true;
    accountEmailSend.textContent = text.sendingCode;
    if (accountEmailStatus) accountEmailStatus.textContent = '';
    try {
      await api('email/code', { email: accountEmailInput.value.trim(), purpose: 'bind', lang }, 15000);
      if (accountEmailStatus) accountEmailStatus.textContent = text.codeSent;
      startAccountCountdown();
    } catch (error) {
      if (accountEmailStatus) accountEmailStatus.textContent = errorText(error, text);
      accountEmailSend.disabled = false;
      accountEmailSend.textContent = text.sendCode;
    }
  });

  emailForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!accountEmailInput || !accountEmailCode || !emailForm) return;
    const button = emailForm.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    if (accountEmailStatus) accountEmailStatus.textContent = '';
    try {
      const member = await api<Account>('email/bind', {
        email: accountEmailInput.value.trim(),
        email_code: accountEmailCode.value.trim(),
      });
      emailForm.reset();
      updateAccount(member);
      if (accountEmailStatus) accountEmailStatus.textContent = text.emailBound;
    } catch (error) {
      if (accountEmailStatus) accountEmailStatus.textContent = errorText(error, text);
    } finally {
      if (button) button.disabled = false;
    }
  });

  emailForm?.addEventListener('reset', () => {
    window.clearInterval(accountEmailTimer);
    if (accountEmailSend) {
      accountEmailSend.disabled = false;
      accountEmailSend.textContent = text.sendCode;
    }
    if (accountEmailStatus) accountEmailStatus.textContent = '';
  });

  nameForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!nameInput) return;
    const button = nameForm.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    if (nameStatus) nameStatus.textContent = '';
    try {
      const member = await api<Account>('account/name', { name: nameInput.value.trim() });
      updateAccount(member);
      if (nameStatus) nameStatus.textContent = text.nameUpdated;
    } catch (error) {
      if (nameStatus) nameStatus.textContent = errorText(error, text);
    } finally {
      if (button) button.disabled = false;
    }
  });

  const clearPasswordMismatch = () => confirmPasswordInput?.setCustomValidity('');
  currentPasswordInput?.addEventListener('input', clearPasswordMismatch);
  newPasswordInput?.addEventListener('input', clearPasswordMismatch);
  confirmPasswordInput?.addEventListener('input', clearPasswordMismatch);

  passwordForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!currentPasswordInput || !newPasswordInput || !confirmPasswordInput) return;
    if (newPasswordInput.value !== confirmPasswordInput.value) {
      confirmPasswordInput.setCustomValidity(text.passwordMismatch);
      confirmPasswordInput.reportValidity();
      return;
    }
    confirmPasswordInput.setCustomValidity('');
    const button = passwordForm.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    if (passwordStatus) passwordStatus.textContent = '';
    try {
      await api('account/password', {
        current_password: currentPasswordInput.value,
        new_password: newPasswordInput.value,
      });
      passwordForm.reset();
      if (passwordStatus) passwordStatus.textContent = text.passwordUpdated;
    } catch (error) {
      if (passwordStatus) passwordStatus.textContent = errorText(error, text);
    } finally {
      if (button) button.disabled = false;
    }
  });

  passwordForm?.addEventListener('reset', () => {
    confirmPasswordInput?.setCustomValidity('');
    if (passwordStatus) passwordStatus.textContent = '';
  });

  async function prepareRegistration(version: number) {
    const fromRetry = document.activeElement === retryConfig;
    registrationCheck.hidden = false;
    checkStatus.textContent = lang==='zh' ? '正在确认注册方式…' : 'Checking registration requirements…';
    retryConfig.hidden = true;
    try {
      await loadConfiguration();
      if (version !== checking) return;
      registrationCheck.hidden = true;
      submitRegistration.disabled = false;
      register.hidden = false;
      if (fromRetry || document.activeElement === find('register-tab')) {
        register.querySelector<HTMLInputElement>('input[name=username]')?.focus({preventScroll:true});
      }
    } catch {
      if (version !== checking) return;
      checkStatus.textContent = lang==='zh' ? '无法确认注册方式，请重试。' : 'Could not check the registration requirements. Please retry.';
      retryConfig.hidden = false;
    }
  }
  retryConfig.addEventListener('click', () => void prepareRegistration(++checking));
  function select(mode: 'login' | 'register' | 'activate') {
    checking++;
    registrationCheck.hidden = true;
    login.hidden = mode !== 'login';
    register.hidden = mode !== 'register' || !ready;
    if (ready && !submitRegistration.dataset.sending) submitRegistration.disabled = false;
    activation.hidden = mode !== 'activate';
    find('login-tab').setAttribute('aria-pressed', String(mode === 'login'));
    find('register-tab').setAttribute('aria-pressed', String(mode === 'register'));
    feedback.textContent = '';
    passwordFields.forEach(({ input, reveal }) => { if (input.form?.hidden) reveal(false); });
    if (mode === 'register' && !ready) void prepareRegistration(checking);
    if (mode !== 'activate') activation.reset();
  }

  const initial = root.dataset.accountPage && new URLSearchParams(location.search).get('view') === 'register'
    ? 'register' : 'login';
  select(initial);

  watchAccount((member) => {
    guest.hidden = Boolean(member);
    profile.hidden = !member;
    find('setup').hidden = !member?.setup;
    if (emailCurrent) emailCurrent.textContent = member?.email || text.emailNotBound;
    if (nameInput && document.activeElement !== nameInput) nameInput.value = member?.name || '';
    const admin = find('role');
    admin.hidden = !member?.moderator || (canManage(member) && !root.dataset.accountPage);
    admin.textContent = member?.moderator === 2 ? text.superAdmin : canManage(member) ? text.moderator : text.inviter;
    if (member) {
      select('login');
      find('account-name').textContent = member.username ? '@' + member.username : '';
      if (root.dataset.accountPage) {
        void loadConfiguration().catch(error => { feedback.textContent = errorText(error, text); });
        const name = member.name || '';
        const count = member.contributions || 0;
        const level = contributionLevel(count);
        find('user').textContent = name;
        find('profile-avatar').textContent = Array.from(name)[0]?.toUpperCase() || '';
        find('profile-count').textContent = new Intl.NumberFormat(lang).format(count);
        find('profile-level').parentElement!.hidden = canManage(member);
        find('profile-level').textContent = level + ' · ' + text.levels[level - 1];
        find('profile-member').textContent = member.invited ? text.invited : text.accountMember;
        find('profile-moderation').hidden = !member.moderator;
        find('profile-moderation').textContent = (canManage(member) ? text.moderation : text.issueInvite) + ' →';
      } else {
        find('user').replaceChildren([text.signedIn, member.name].join(' '), memberBadges(member, text));
      }
    }
  });

  function switchView(mode:'login'|'register') {
    select(mode);
    if (root.dataset.accountPage) {
      const url=new URL(location.href);
      url.searchParams.set('view',mode);
      url.hash='account';
      history.replaceState(history.state,'',url);
    }
  }
  find('login-tab').addEventListener('click', () => switchView('login'));
  find('register-tab').addEventListener('click', () => switchView('register'));
  // Decide before the header records the new language. Never transfer form values.
  window.addEventListener('click',event=>{
    if (guest.hidden || event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element && event.target.closest('a[data-language-switch]'))) return;
    const forms=[login,register,activation];
    if (!forms.some(form=>Array.from(form.querySelectorAll('input')).some(i=>i.value))) return;
    if (!window.confirm(lang==='zh'?'切换语言会清空已填的登录或注册信息。继续切换？':'Switching languages clears sign-in and registration details. Continue?')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    forms.forEach(form=>form.reset());
  },true);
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
      if (path === 'register' && (!ready || register.hidden || submitRegistration.disabled)) return;
      if (!checkMatch()) {
        confirmation?.reportValidity();
        return;
      }
      const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
      button.dataset.sending = 'true';
      button.disabled = true;
      feedback.textContent = '';
      try {
        if (path === 'register') {
          await loadConfiguration();
          if (!form.reportValidity()) return;
        }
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
        delete button.dataset.sending;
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
      switchView('login');
      updateAccount(null);
      login.querySelector('input')?.focus();
    } catch (error) {
      feedback.textContent = errorText(error, text);
    } finally {
      logout.disabled = false;
    }
  });
}

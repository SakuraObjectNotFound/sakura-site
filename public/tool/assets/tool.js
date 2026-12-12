const page = document.querySelector('[data-tool]')?.dataset.tool;
const toolScriptUrl = document.currentScript?.src;

function setStatus(element, message, state = '') {
  if (!element) return;
  element.textContent = message;
  element.className = state ? 'field-help ' + state : 'field-help';
}

async function copyText(value, status) {
  try {
    await navigator.clipboard.writeText(value);
    setStatus(status, '已复制到剪贴板。', 'success');
  } catch {
    setStatus(status, '浏览器未授予剪贴板权限，请手动选择并复制。', 'error');
  }
}

if (page === 'directory') {
  const cards = [...document.querySelectorAll('[data-tool-card]')];
  const search = document.querySelector('#tool-search-input');
  const count = document.querySelector('#tool-count');
  const empty = document.querySelector('#empty-tools');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const url = new URL(location.href);
  let activeFilter = filters.find(button => button.dataset.filter === url.searchParams.get('filter'))?.dataset.filter || 'all';
  search.value = url.searchParams.get('q') || '';
  const searchTerms = new Map(cards.map(card => [card, (card.dataset.search + ' ' + card.textContent).toLocaleLowerCase()]));
  let favorites = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem('sakura-toolbox-favorites') || '[]');
    if (Array.isArray(stored)) favorites = new Set(stored.filter((id) => typeof id === 'string'));
  } catch {}

  function renderDirectory() {
    const query = search.value.trim().toLocaleLowerCase();
    for (const [key, value] of [['q', search.value.trim()], ['filter', activeFilter === 'all' ? '' : activeFilter]]) {
      if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
    filters.forEach(item => {
      const selected = item.dataset.filter === activeFilter;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    let visible = 0;
    for (const card of cards) {
      const categoryMatch = activeFilter === 'all'
        || (activeFilter === 'favorites' ? favorites.has(card.dataset.id) : card.dataset.category.split(' ').includes(activeFilter));
      const searchMatch = !query || searchTerms.get(card).includes(query);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible += 1;
      const button = card.querySelector('[data-favorite-button]');
      const selected = favorites.has(card.dataset.id);
      button?.setAttribute('aria-pressed', String(selected));
      if (button) {
        button.textContent = selected ? '★' : '☆';
        const title = card.querySelector('h2')?.textContent || '工具';
        button.setAttribute('aria-label', (selected ? '取消收藏 ' : '收藏 ') + title);
      }
    }
    count.textContent = visible + ' 项工具';
    empty.hidden = visible > 0;
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    renderDirectory();
  }));
  cards.forEach((card) => card.querySelector('[data-favorite-button]')?.addEventListener('click', () => {
    const id = card.dataset.id;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    try { localStorage.setItem('sakura-toolbox-favorites', JSON.stringify([...favorites])); } catch {}
    renderDirectory();
  }));
  search.addEventListener('input', renderDirectory);
  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey
      && !(target instanceof HTMLInputElement) && !(target instanceof HTMLTextAreaElement)) {
      event.preventDefault();
      search.focus();
    }
  });
  renderDirectory();
}

if (page === 'json') {
  const input = document.querySelector('#json-input');
  const output = document.querySelector('#json-output');
  const status = document.querySelector('#json-status');
  const indent = document.querySelector('#indent-size');

  function sortKeys(value) {
    if (Array.isArray(value)) return value.map(sortKeys);
    if (value && typeof value === 'object') {
      return Object.fromEntries(
        Object.keys(value).sort((a, b) => a.localeCompare(b)).map((key) => [key, sortKeys(value[key])])
      );
    }
    return value;
  }

  function renderJson(compact = false, sort = false) {
    try {
      const parsed = JSON.parse(input.value);
      const value = sort ? sortKeys(parsed) : parsed;
      output.value = compact ? JSON.stringify(value) : JSON.stringify(value, null, Number(indent.value));
      setStatus(status, 'JSON 语法有效。', 'success');
    } catch (error) {
      output.value = '';
      const match = error.message.match(/position\s+(\d+)/i);
      let location = '';
      if (match) {
        const before = input.value.slice(0, Number(match[1]));
        const line = before.split('\n').length;
        const column = before.length - before.lastIndexOf('\n');
        location = '（第 ' + line + ' 行，第 ' + column + ' 列）';
      }
      setStatus(status, '解析失败' + location + '：' + error.message, 'error');
    }
  }

  document.querySelector('#format-json').addEventListener('click', () => renderJson());
  document.querySelector('#minify-json').addEventListener('click', () => renderJson(true));
  document.querySelector('#sort-json').addEventListener('click', () => renderJson(false, true));
  document.querySelector('#clear-json').addEventListener('click', () => {
    input.value = '';
    output.value = '';
    setStatus(status, '输入和结果已清空。');
    input.focus();
  });
  document.querySelector('#load-sample').addEventListener('click', () => {
    input.value = JSON.stringify({ service: 'notes-api', version: 1, features: ['search', 'streaming'], healthy: true });
    renderJson();
  });
  document.querySelector('#copy-json').addEventListener('click', () => copyText(output.value, status));
  document.querySelector('#json-file').addEventListener('change', async (event) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    try {
      input.value = await file.text();
      renderJson();
    } catch {
      setStatus(status, '浏览器读取文件时遇到错误。', 'error');
    }
    event.currentTarget.value = '';
  });
}

if (page === 'cron') {
  const labels = ['分钟', '小时', '日期', '月份', '星期'];
  const ranges = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]];
  const names = ['minute', 'hour', 'day', 'month', 'weekday'];

  function parseField(source, min, max, fieldName) {
    const values = new Set();
    const parts = source.split(',');
    if (!source || parts.some((part) => part.length === 0)) throw new Error(fieldName + '字段含有空项。');
    for (const part of parts) {
      const match = part.match(/^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/);
      if (!match) throw new Error(fieldName + '字段“' + part + '”格式无效。');
      const base = match[1];
      const step = match[2] ? Number(match[2]) : 1;
      if (step < 1) throw new Error(fieldName + '字段的步长需要大于 0。');
      let start;
      let end;
      if (base === '*') {
        [start, end] = [min, max];
      } else if (base.includes('-')) {
        [start, end] = base.split('-').map(Number);
      } else {
        start = Number(base);
        end = match[2] ? max : start;
      }
      if (start < min || end > max || start > end) {
        throw new Error(fieldName + '字段的取值范围是 ' + min + '–' + max + '。');
      }
      for (let value = start; value <= end; value += step) {
        values.add(fieldName === 'weekday' && value === 7 ? 0 : value);
      }
    }
    return { values, wildcard: source.startsWith('*') };
  }

  function matchesDate(date, fields) {
    const minuteMatch = fields.minute.values.has(date.getMinutes());
    const hourMatch = fields.hour.values.has(date.getHours());
    const monthMatch = fields.month.values.has(date.getMonth() + 1);
    const dayMatch = fields.day.values.has(date.getDate());
    const weekdayMatch = fields.weekday.values.has(date.getDay());
    const dateMatch = fields.day.wildcard || fields.weekday.wildcard
      ? dayMatch && weekdayMatch
      : dayMatch || weekdayMatch;
    return minuteMatch && hourMatch && monthMatch && dateMatch;
  }

  function nextRuns(fields, amount) {
    const cursor = new Date();
    cursor.setSeconds(0, 0);
    cursor.setMinutes(cursor.getMinutes() + 1);
    const found = [];
    const limit = 366 * 24 * 60 * 5;
    for (let count = 0; count < limit && found.length < amount; count += 1) {
      if (matchesDate(cursor, fields)) found.push(new Date(cursor));
      cursor.setMinutes(cursor.getMinutes() + 1);
    }
    return found;
  }

  function renderCron() {
    const input = document.querySelector('#cron-input').value.trim();
    const error = document.querySelector('#cron-error');
    const result = document.querySelector('#cron-result');
    error.hidden = true;
    result.replaceChildren();
    try {
      const parts = input.split(/\s+/);
      if (parts.length !== 5) throw new Error('请输入五个字段：分、时、日、月、周。');
      const fields = Object.fromEntries(parts.map((part, index) => [
        names[index],
        parseField(part, ranges[index][0], ranges[index][1], labels[index]),
      ]));
      const fieldGrid = document.createElement('div');
      fieldGrid.className = 'cron-fields';
      parts.forEach((part, index) => {
        const card = document.createElement('div');
        card.className = 'cron-field';
        const code = document.createElement('code');
        const label = document.createElement('span');
        code.textContent = part;
        label.textContent = labels[index];
        card.append(code, label);
        fieldGrid.append(card);
      });
      const heading = document.createElement('h2');
      heading.textContent = '接下来五次运行';
      const list = document.createElement('ol');
      list.className = 'run-list';
      const formatter = new Intl.DateTimeFormat(undefined, {
        year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      });
      for (const run of nextRuns(fields, 5)) {
        const item = document.createElement('li');
        const time = document.createElement('time');
        time.dateTime = run.toISOString();
        time.textContent = formatter.format(run);
        const offset = -run.getTimezoneOffset();
        const zone = 'UTC' + (offset >= 0 ? '+' : '') + String(Math.trunc(offset / 60)).padStart(2, '0') + ':' + String(Math.abs(offset % 60)).padStart(2, '0');
        const hint = document.createElement('span');
        hint.textContent = zone;
        item.append(time, hint);
        list.append(item);
      }
      if (!list.children.length) throw new Error('未来五年内没有匹配时间。');
      result.append(fieldGrid, heading, list);
    } catch (parseError) {
      error.textContent = parseError.message;
      error.hidden = false;
    }
  }

  document.querySelector('#parse-cron').addEventListener('click', renderCron);
  document.querySelector('#cron-input').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') renderCron();
  });
  renderCron();
}

if (page === 'jwt') {
  const input = document.querySelector('#jwt-input');
  const status = document.querySelector('#jwt-status');
  const output = document.querySelector('#jwt-output');

  function decodeSegment(segment) {
    if (!/^[A-Za-z0-9_-]+$/.test(segment) || segment.length % 4 === 1) {
      throw new Error('Base64URL 字符无效');
    }
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
    const bytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function renderTimes(payload) {
    const target = document.querySelector('#jwt-times');
    target.replaceChildren();
    for (const [key, label] of [['iat', '签发时间 iat'], ['nbf', '生效时间 nbf'], ['exp', '过期时间 exp']]) {
      if (typeof payload[key] !== 'number') continue;
      const item = document.createElement('div');
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      const date = new Date(payload[key] * 1000);
      term.textContent = label;
      value.textContent = Number.isNaN(date.valueOf()) ? '时间戳无效' : date.toLocaleString();
      item.append(term, value);
      target.append(item);
    }
  }

  document.querySelector('#decode-jwt').addEventListener('click', () => {
    const parts = input.value.trim().split('.');
    if (parts.length !== 3 || parts.some((part) => !part)) {
      output.hidden = true;
      setStatus(status, 'JWT 需要包含 header、payload 和 signature 三段。', 'error');
      return;
    }
    try {
      const header = decodeSegment(parts[0]);
      const payload = decodeSegment(parts[1]);
      document.querySelector('#jwt-header-output').textContent = JSON.stringify(header, null, 2);
      document.querySelector('#jwt-payload-output').textContent = JSON.stringify(payload, null, 2);
      document.querySelector('#jwt-signature-output').textContent = parts[2];
      renderTimes(payload);
      output.hidden = false;
      setStatus(status, '解码完成。签名状态仍为未验证。', 'success');
    } catch {
      output.hidden = true;
      setStatus(status, 'Header 或 payload 不是有效的 Base64URL 编码 JSON。', 'error');
    }
  });
  document.querySelector('#clear-jwt').addEventListener('click', () => {
    input.value = '';
    output.hidden = true;
    setStatus(status, '输入和结果已清空。');
    input.focus();
  });
  document.querySelectorAll('[data-copy-target]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.copyTarget);
      copyText(target.textContent, status);
    });
  });
}

if (page === 'lab') {
  const tabButtons = [...document.querySelectorAll('[data-lab-tab]')];
  const panels = [...document.querySelectorAll('[data-lab-panel]')];

  function selectLabTab(name, updateHash = true) {
    const valid = tabButtons.some((button) => button.dataset.labTab === name);
    const selected = valid ? name : 'encoding';
    tabButtons.forEach((button) => {
      const current = button.dataset.labTab === selected;
      button.classList.toggle('active', current);
      button.setAttribute('aria-selected', String(current));
      button.tabIndex = current ? 0 : -1;
    });
    panels.forEach((panel) => { panel.hidden = panel.dataset.labPanel !== selected; });
    if (updateHash && location.hash !== '#' + selected) history.replaceState(null, '', '#' + selected);
  }

  tabButtons.forEach((button) => button.addEventListener('click', () => selectLabTab(button.dataset.labTab)));
  document.querySelector('.lab-tabs').addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const current = tabButtons.findIndex((button) => button.getAttribute('aria-selected') === 'true');
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? tabButtons.length - 1
        : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length;
    tabButtons[next].focus();
    selectLabTab(tabButtons[next].dataset.labTab);
  });
  window.addEventListener('hashchange', () => selectLabTab(location.hash.slice(1), false));
  selectLabTab(location.hash.slice(1) || 'encoding', false);

  const encodingInput = document.querySelector('#encoding-input');
  const encodingOutput = document.querySelector('#encoding-output');
  const encodingStatus = document.querySelector('#encoding-status');
  function bytesToBase64(bytes) {
    let binary = '';
    const step = 0x8000;
    for (let offset = 0; offset < bytes.length; offset += step) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + step));
    }
    return btoa(binary);
  }
  function base64ToBytes(value) {
    let normalized = value.trim().replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
    if (!normalized || !/^[A-Za-z0-9+/]*={0,2}$/.test(normalized) || normalized.length % 4 === 1) {
      throw new Error('请输入有效的 Base64 文本。');
    }
    normalized = normalized.replace(/=+$/, '').padEnd(Math.ceil(normalized.replace(/=+$/, '').length / 4) * 4, '=');
    const binary = atob(normalized);
    return Uint8Array.from(binary, (character) => character.charCodeAt(0));
  }
  document.querySelector('#run-encoding').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      const value = encodingInput.value;
      const mode = document.querySelector('#encoding-mode').value;
      if (mode === 'base64-encode') encodingOutput.value = bytesToBase64(new TextEncoder().encode(value));
      if (mode === 'base64-decode') encodingOutput.value = new TextDecoder('utf-8', { fatal: true }).decode(base64ToBytes(value));
      if (mode === 'url-encode') encodingOutput.value = encodeURIComponent(value);
      if (mode === 'url-decode') encodingOutput.value = decodeURIComponent(value);
      if (mode === 'sha-256') {
        const bytes = new TextEncoder().encode(value);
        if (bytes.length > 1024 * 1024) throw new Error('SHA-256 输入上限为 1 MB。');
        if (!crypto.subtle) throw new Error('当前浏览器上下文未提供 Web Crypto。');
        const digest = await crypto.subtle.digest('SHA-256', bytes);
        encodingOutput.value = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
      }
      setStatus(encodingStatus, '转换完成。', 'success');
    } catch (error) {
      encodingOutput.value = '';
      setStatus(encodingStatus, '转换失败：' + error.message, 'error');
    } finally {
      button.disabled = false;
    }
  });
  document.querySelector('#clear-encoding').addEventListener('click', () => {
    encodingInput.value = '';
    encodingOutput.value = '';
    setStatus(encodingStatus, '输入和结果已清空。');
    encodingInput.focus();
  });
  document.querySelector('#copy-encoding').addEventListener('click', () => copyText(encodingOutput.value, encodingStatus));

  const timestampInput = document.querySelector('#timestamp-input');
  const timestampStatus = document.querySelector('#timestamp-status');
  const timestampResults = document.querySelector('#timestamp-results');
  function renderTimestamp(milliseconds, sourceUnit) {
    if (!Number.isFinite(milliseconds) || Math.abs(milliseconds) > 8.64e15) throw new Error('时间戳超出可显示范围。');
    const date = new Date(milliseconds);
    if (Number.isNaN(date.valueOf())) throw new Error('无法解析这个时间戳。');
    document.querySelector('#timestamp-iso').textContent = date.toISOString();
    document.querySelector('#timestamp-local').textContent = date.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'long' });
    document.querySelector('#timestamp-seconds').textContent = String(Math.floor(milliseconds / 1000));
    document.querySelector('#timestamp-milliseconds').textContent = String(Math.trunc(milliseconds));
    timestampResults.hidden = false;
    setStatus(timestampStatus, '按 ' + sourceUnit + ' 解析。', 'success');
  }
  document.querySelector('#convert-timestamp').addEventListener('click', () => {
    const raw = timestampInput.value.trim();
    const value = Number(raw);
    if (!raw || !Number.isSafeInteger(value)) {
      timestampResults.hidden = true;
      setStatus(timestampStatus, '请输入安全范围内的整数时间戳。', 'error');
      return;
    }
    const unit = document.querySelector('#timestamp-unit').value;
    const isMilliseconds = unit === 'milliseconds' || (unit === 'auto' && Math.abs(value) >= 1e12);
    try { renderTimestamp(isMilliseconds ? value : value * 1000, isMilliseconds ? '毫秒' : '秒'); }
    catch (error) { timestampResults.hidden = true; setStatus(timestampStatus, error.message, 'error'); }
  });
  document.querySelector('#timestamp-input').value = String(Math.floor(Date.now() / 1000));
  document.querySelector('#convert-timestamp').click();
  document.querySelector('#copy-timestamp').addEventListener('click', () => copyText(document.querySelector('#timestamp-iso').textContent, timestampStatus));
  document.querySelector('#date-to-timestamp').addEventListener('click', () => {
    const value = document.querySelector('#date-input').value;
    const status = document.querySelector('#date-status');
    const milliseconds = value ? new Date(value).getTime() : Number.NaN;
    if (!Number.isFinite(milliseconds)) { setStatus(status, '请选择有效的本地日期时间。', 'error'); return; }
    setStatus(status, 'Unix 秒：' + Math.floor(milliseconds / 1000) + ' · Unix 毫秒：' + Math.trunc(milliseconds), 'success');
  });

  const textInput = document.querySelector('#text-input');
  function updateTextMetrics() {
    const value = textInput.value;
    const graphemes = typeof Intl.Segmenter === 'function'
      ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)].length
      : Array.from(value).length;
    const words = typeof Intl.Segmenter === 'function'
      ? [...new Intl.Segmenter(undefined, { granularity: 'word' }).segment(value)].filter((part) => part.isWordLike).length
      : (value.trim() ? value.trim().split(/\s+/u).length : 0);
    document.querySelector('#text-chars').textContent = String(graphemes);
    document.querySelector('#text-words').textContent = String(words);
    document.querySelector('#text-lines').textContent = String(value ? value.split(/\r\n|\n|\r/).length : 0);
    document.querySelector('#text-bytes').textContent = String(new TextEncoder().encode(value).length);
  }
  textInput.addEventListener('input', updateTextMetrics);
  document.querySelector('#clear-text').addEventListener('click', () => { textInput.value = ''; updateTextMetrics(); textInput.focus(); });
  document.querySelectorAll('[data-text-action]').forEach((button) => button.addEventListener('click', () => {
    const lines = textInput.value.split(/\r\n|\n|\r/);
    const action = button.dataset.textAction;
    if (action === 'trim') textInput.value = lines.map((line) => line.trim()).join('\n');
    if (action === 'sort') textInput.value = [...lines].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).join('\n');
    if (action === 'unique') textInput.value = [...new Set(lines)].join('\n');
    if (action === 'upper') textInput.value = textInput.value.toLocaleUpperCase();
    if (action === 'lower') textInput.value = textInput.value.toLocaleLowerCase();
    updateTextMetrics();
    setStatus(document.querySelector('#text-status'), '处理完成；输入框已更新。', 'success');
    textInput.focus();
  }));
  updateTextMetrics();

  function randomIndex(maxExclusive) {
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    const value = new Uint32Array(1);
    do { crypto.getRandomValues(value); } while (value[0] >= limit);
    return value[0] % maxExclusive;
  }
  function makeUuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20);
  }
  document.querySelector('#make-uuid').addEventListener('click', () => {
    const amount = Number(document.querySelector('#uuid-count').value);
    document.querySelector('#uuid-output').value = Array.from({ length: amount }, makeUuid).join('\n');
    setStatus(document.querySelector('#uuid-status'), '已生成 ' + amount + ' 个 UUID v4。', 'success');
  });
  document.querySelector('#copy-uuid').addEventListener('click', () => copyText(document.querySelector('#uuid-output').value, document.querySelector('#uuid-status')));
  document.querySelector('#make-uuid').click();
  const passwordLength = document.querySelector('#password-length');
  const passwordOutput = document.querySelector('#password-output');
  function generatePassword() {
    const groups = [];
    if (document.querySelector('#password-lower').checked) groups.push('abcdefghijklmnopqrstuvwxyz');
    if (document.querySelector('#password-upper').checked) groups.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    if (document.querySelector('#password-number').checked) groups.push('23456789');
    if (document.querySelector('#password-symbol').checked) groups.push('!@#$%^&*()-_=+[]{}:,.?');
    if (!groups.length) throw new Error('至少选择一个字符集。');
    const length = Number(passwordLength.value);
    if (groups.length > length) throw new Error('当前密码长度不足以包含全部已选字符集。');
    const characters = groups.map((group) => group[randomIndex(group.length)]);
    const pool = groups.join('');
    while (characters.length < length) characters.push(pool[randomIndex(pool.length)]);
    for (let index = characters.length - 1; index > 0; index -= 1) {
      const swap = randomIndex(index + 1);
      [characters[index], characters[swap]] = [characters[swap], characters[index]];
    }
    passwordOutput.value = characters.join('');
    setStatus(document.querySelector('#password-status'), '已按所选字符集生成 ' + length + ' 位密码。', 'success');
  }
  passwordLength.addEventListener('input', () => { document.querySelector('#password-length-value').textContent = passwordLength.value; });
  document.querySelector('#make-password').addEventListener('click', () => {
    try { generatePassword(); }
    catch (error) { passwordOutput.value = ''; setStatus(document.querySelector('#password-status'), error.message, 'error'); }
  });
  document.querySelector('#copy-password').addEventListener('click', () => copyText(passwordOutput.value, document.querySelector('#password-status')));
  document.querySelector('#make-password').click();

  let regexWorker;
  let regexTimer;
  function stopRegexWorker() {
    if (regexTimer) clearTimeout(regexTimer);
    regexWorker?.terminate();
    regexWorker = null;
  }
  document.querySelector('#run-regex').addEventListener('click', () => {
    stopRegexWorker();
    const pattern = document.querySelector('#regex-pattern').value;
    const flags = document.querySelector('#regex-flags').value;
    const text = document.querySelector('#regex-input').value;
    const status = document.querySelector('#regex-status');
    const result = document.querySelector('#regex-result');
    const target = document.querySelector('#regex-matches');
    result.hidden = true;
    target.replaceChildren();
    if (pattern.length > 300 || text.length > 12000) { setStatus(status, '表达式上限为 300 字符，测试文本上限为 12,000 字符。', 'error'); return; }
    if (!/^[gimsuv]*$/.test(flags) || new Set(flags).size !== flags.length || (flags.includes('u') && flags.includes('v'))) {
      setStatus(status, 'flags 仅支持 g、i、m、s、u、v，且每个字母只能出现一次。', 'error'); return;
    }
    try {
      regexWorker = new Worker(new URL('./regex-worker.js', toolScriptUrl));
    } catch {
      setStatus(status, '浏览器未能启动正则 Worker。', 'error'); return;
    }
    regexWorker.addEventListener('message', (event) => {
      const data = event.data;
      stopRegexWorker();
      if (!data.ok) { setStatus(status, data.error, 'error'); return; }
      document.querySelector('#regex-summary').textContent = data.matches.length
        ? '找到 ' + data.matches.length + ' 个匹配' + (data.truncated ? '（最多显示 100 个）' : '')
        : '没有匹配项。';
      data.matches.forEach((match, index) => {
        const item = document.createElement('li');
        const code = document.createElement('code');
        code.textContent = match.value || '(空匹配)';
        const position = document.createElement('span');
        position.textContent = ' · 索引 ' + match.index + '–' + match.end;
        item.append(document.createTextNode((index + 1) + '. '), code, position);
        if (match.groups.length) {
          const groups = document.createElement('span');
          groups.className = 'match-groups';
          groups.textContent = '捕获组：' + JSON.stringify(match.groups);
          item.append(groups);
        }
        target.append(item);
      });
      result.hidden = false;
      setStatus(status, '正则计算在浏览器 Worker 中完成。', 'success');
    }, { once: true });
    regexWorker.addEventListener('error', () => {
      stopRegexWorker();
      setStatus(status, '正则 Worker 执行失败。', 'error');
    }, { once: true });
    regexTimer = setTimeout(() => {
      stopRegexWorker();
      setStatus(status, '计算超过 800 毫秒，已终止本次匹配。请缩短输入或调整表达式。', 'error');
    }, 800);
    regexWorker.postMessage({ pattern, flags, text });
  });
  document.querySelector('#clear-regex').addEventListener('click', () => {
    stopRegexWorker();
    document.querySelector('#regex-pattern').value = '';
    document.querySelector('#regex-input').value = '';
    document.querySelector('#regex-result').hidden = true;
    setStatus(document.querySelector('#regex-status'), '已清空。');
  });

  let originalImageUrl;
  let resultImageUrl;
  let imageBitmap;
  let imageFile;
  const imageStatus = document.querySelector('#image-status');
  const imageFileInput = document.querySelector('#image-file');
  function revokeImageUrl(value) { if (value) URL.revokeObjectURL(value); }
  imageFileInput.addEventListener('change', async () => {
    const file = imageFileInput.files?.[0];
    imageFileInput.value = '';
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) { setStatus(imageStatus, '图片文件需要小于 20 MB。', 'error'); return; }
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setStatus(imageStatus, '请选择 PNG、JPEG 或 WebP 文件。', 'error'); return; }
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width * bitmap.height > 24000000) { bitmap.close(); setStatus(imageStatus, '原图像素总数需要少于 24,000,000。', 'error'); return; }
      imageBitmap?.close();
      imageBitmap = bitmap;
      imageFile = file;
      revokeImageUrl(originalImageUrl);
      revokeImageUrl(resultImageUrl);
      originalImageUrl = URL.createObjectURL(file);
      resultImageUrl = null;
      const original = document.querySelector('#image-original');
      original.src = originalImageUrl;
      document.querySelector('#image-original-info').textContent = bitmap.width + ' × ' + bitmap.height + ' · ' + formatBytes(file.size);
      document.querySelector('#image-width').value = bitmap.width;
      document.querySelector('#image-height').value = bitmap.height;
      document.querySelector('#image-result-preview').hidden = true;
      document.querySelector('#image-placeholder').hidden = false;
      document.querySelector('#download-image').hidden = true;
      document.querySelector('#image-result-info').textContent = '';
      document.querySelector('#image-controls').hidden = false;
      setStatus(imageStatus, '图片已读取到当前浏览器。', 'success');
    } catch {
      setStatus(imageStatus, '浏览器无法读取这张图片。', 'error');
    }
  });
  function formatBytes(amount) {
    if (amount < 1024) return amount + ' B';
    if (amount < 1024 * 1024) return (amount / 1024).toFixed(1) + ' KB';
    return (amount / 1024 / 1024).toFixed(2) + ' MB';
  }
  document.querySelector('#image-width').addEventListener('input', (event) => {
    if (document.querySelector('#image-lock').checked && imageBitmap) document.querySelector('#image-height').value = Math.max(1, Math.round(Number(event.target.value) * imageBitmap.height / imageBitmap.width));
  });
  document.querySelector('#image-height').addEventListener('input', (event) => {
    if (document.querySelector('#image-lock').checked && imageBitmap) document.querySelector('#image-width').value = Math.max(1, Math.round(Number(event.target.value) * imageBitmap.width / imageBitmap.height));
  });
  const quality = document.querySelector('#image-quality');
  quality.addEventListener('input', () => { document.querySelector('#image-quality-value').textContent = quality.value + '%'; });
  document.querySelector('#image-format').addEventListener('change', (event) => { quality.disabled = event.target.value === 'image/png'; });
  document.querySelector('#process-image').addEventListener('click', () => {
    if (!imageBitmap || !imageFile) return;
    const width = Number(document.querySelector('#image-width').value);
    const height = Number(document.querySelector('#image-height').value);
    if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 8000 || height > 8000 || width * height > 24000000) {
      setStatus(imageStatus, '输出尺寸需为 1–8,000 像素，像素总数需少于 24,000,000。', 'error'); return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) { setStatus(imageStatus, '浏览器无法创建 Canvas。', 'error'); return; }
    if (document.querySelector('#image-format').value === 'image/jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
    }
    context.drawImage(imageBitmap, 0, 0, width, height);
    const type = document.querySelector('#image-format').value;
    canvas.toBlob((blob) => {
      if (!blob) { setStatus(imageStatus, '浏览器无法生成结果文件。', 'error'); return; }
      revokeImageUrl(resultImageUrl);
      resultImageUrl = URL.createObjectURL(blob);
      const preview = document.querySelector('#image-result-preview');
      preview.src = resultImageUrl;
      preview.hidden = false;
      document.querySelector('#image-placeholder').hidden = true;
      const ratio = Math.round((1 - blob.size / imageFile.size) * 100);
      const change = ratio >= 0 ? '减少 ' + ratio + '%' : '增加 ' + Math.abs(ratio) + '%';
      document.querySelector('#image-result-info').textContent = width + ' × ' + height + ' · ' + formatBytes(blob.size) + ' · ' + change;
      const link = document.querySelector('#download-image');
      const extension = blob.type === 'image/jpeg' ? 'jpg' : blob.type.split('/')[1] || 'png';
      const baseName = imageFile.name.replace(/\.[^.]+$/, '');
      link.href = resultImageUrl;
      link.download = baseName + '-resized.' + extension;
      link.hidden = false;
      setStatus(imageStatus, '处理完成，结果按 ' + blob.type + ' 导出。', 'success');
    }, type, Number(quality.value) / 100);
  });
  window.addEventListener('pagehide', () => {
    revokeImageUrl(originalImageUrl);
    revokeImageUrl(resultImageUrl);
    imageBitmap?.close();
  });
}

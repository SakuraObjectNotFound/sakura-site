const zh = document.documentElement.lang.startsWith('zh');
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
    setStatus(status, (zh ? '已复制到剪贴板。' : "Copied to clipboard."), 'success');
  } catch {
    setStatus(status, (zh ? '浏览器未授予剪贴板权限，请手动选择并复制。' : "Clipboard access is unavailable. Select and copy the text manually."), 'error');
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
        const title = card.querySelector('h2')?.textContent || (zh ? '工具' : "Tool");
        button.setAttribute('aria-label', (selected ? (zh ? '取消收藏 ' : "Remove from favorites · ") : (zh ? '收藏 ' : "Add to favorites · ")) + title);
      }
    }
    count.textContent = visible + (zh ? ' 项工具' : visible === 1 ? ' tool' : ' tools');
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
      setStatus(status, (zh ? 'JSON 语法有效。' : "Valid JSON."), 'success');
    } catch (error) {
      output.value = '';
      const match = error.message.match(/position\s+(\d+)/i);
      let location = '';
      if (match) {
        const before = input.value.slice(0, Number(match[1]));
        const line = before.split('\n').length;
        const column = before.length - before.lastIndexOf('\n');
        location = (zh ? '（第 ' : " (line ") + line + (zh ? ' 行，第 ' : ", column ") + column + (zh ? ' 列）' : ")");
      }
      setStatus(status, (zh ? '解析失败' : "Could not parse input") + location + (zh ? '：' : ' — ') + error.message, 'error');
    }
  }

  document.querySelector('#format-json').addEventListener('click', () => renderJson());
  document.querySelector('#minify-json').addEventListener('click', () => renderJson(true));
  document.querySelector('#sort-json').addEventListener('click', () => renderJson(false, true));
  document.querySelector('#clear-json').addEventListener('click', () => {
    input.value = '';
    output.value = '';
    setStatus(status, (zh ? '输入和结果已清空。' : "Input and output cleared."));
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
      setStatus(status, (zh ? '浏览器读取文件时遇到错误。' : "Your browser could not read this file."), 'error');
    }
    event.currentTarget.value = '';
  });
}

if (page === 'cron') {
  const labels = [(zh ? '分钟' : "Minute"), (zh ? '小时' : "Hour"), (zh ? '日期' : "Day of month"), (zh ? '月份' : "Month"), (zh ? '星期' : "Day of week")];
  const ranges = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]];
  const names = ['minute', 'hour', 'day', 'month', 'weekday'];

  function parseField(source, min, max, fieldName) {
    const values = new Set();
    const parts = source.split(',');
    if (!source || parts.some((part) => part.length === 0)) throw new Error(fieldName + (zh ? '字段含有空项。' : " field contains an empty item."));
    for (const part of parts) {
      const match = part.match(/^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/);
      if (!match) throw new Error(fieldName + (zh ? '字段“' : " field has an invalid value “") + part + (zh ? '”格式无效。' : "”."));
      const base = match[1];
      const step = match[2] ? Number(match[2]) : 1;
      if (step < 1) throw new Error(fieldName + (zh ? '字段的步长需要大于 0。' : " step must be greater than zero."));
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
        throw new Error(fieldName + (zh ? '字段的取值范围是 ' : " must be in the range ") + min + '–' + max + (zh ? '。' : '.'));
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
      if (parts.length !== 5) throw new Error((zh ? '请输入五个字段：分、时、日、月、周。' : "Enter five fields in this order — minute, hour, day of month, month, day of week."));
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
      heading.textContent = (zh ? '接下来五次运行' : "Next five runs");
      const list = document.createElement('ol');
      list.className = 'run-list';
      const formatter = new Intl.DateTimeFormat(document.documentElement.lang, {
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
      if (!list.children.length) throw new Error((zh ? '未来五年内没有匹配时间。' : "No matching time in the next five years."));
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
      throw new Error((zh ? 'Base64URL 字符无效' : "Invalid Base64URL characters"));
    }
    const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
    const bytes = Uint8Array.from(atob(padded), (character) => character.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function renderTimes(payload) {
    const target = document.querySelector('#jwt-times');
    target.replaceChildren();
    for (const [key, label] of [['iat', (zh ? '签发时间 iat' : "Issued at (iat)")], ['nbf', (zh ? '生效时间 nbf' : "Valid from (nbf)")], ['exp', (zh ? '过期时间 exp' : "Expires (exp)")]]) {
      if (typeof payload[key] !== 'number') continue;
      const item = document.createElement('div');
      const term = document.createElement('dt');
      const value = document.createElement('dd');
      const date = new Date(payload[key] * 1000);
      term.textContent = label;
      value.textContent = Number.isNaN(date.valueOf()) ? (zh ? '时间戳无效' : "Invalid timestamp") : date.toLocaleString(document.documentElement.lang);
      item.append(term, value);
      target.append(item);
    }
  }

  document.querySelector('#decode-jwt').addEventListener('click', () => {
    const parts = input.value.trim().split('.');
    if (parts.length !== 3 || parts.some((part) => !part)) {
      output.hidden = true;
      setStatus(status, (zh ? 'JWT 需要包含 header、payload 和 signature 三段。' : "A JWT needs three segments — header, payload and signature."), 'error');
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
      setStatus(status, (zh ? '解码完成。签名状态仍为未验证。' : "Decoded. The signature is still unverified."), 'success');
    } catch {
      output.hidden = true;
      setStatus(status, (zh ? 'Header 或 payload 不是有效的 Base64URL 编码 JSON。' : "The header or payload is not valid Base64URL-encoded JSON."), 'error');
    }
  });
  document.querySelector('#clear-jwt').addEventListener('click', () => {
    input.value = '';
    output.hidden = true;
    setStatus(status, (zh ? '输入和结果已清空。' : "Input and output cleared."));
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
    const active = tabButtons.find(button => button.dataset.labTab === selected);
    const tabs = active.parentElement;
    if (tabs.scrollWidth > tabs.clientWidth) {
      const delta = active.getBoundingClientRect().left - tabs.getBoundingClientRect().left;
      tabs.scrollLeft += delta - (tabs.clientWidth - active.offsetWidth) / 2;
    }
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
      throw new Error((zh ? '请输入有效的 Base64 文本。' : "Enter valid Base64 text."));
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
        if (bytes.length > 1024 * 1024) throw new Error((zh ? 'SHA-256 输入上限为 1 MB。' : "SHA-256 accepts up to 1 MB."));
        if (!crypto.subtle) throw new Error((zh ? '当前浏览器上下文未提供 Web Crypto。' : "Web Crypto is unavailable in this browser context."));
        const digest = await crypto.subtle.digest('SHA-256', bytes);
        encodingOutput.value = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
      }
      setStatus(encodingStatus, (zh ? '转换完成。' : "Conversion complete."), 'success');
    } catch (error) {
      encodingOutput.value = '';
      setStatus(encodingStatus, (zh ? '转换失败：' : "Conversion failed — ") + error.message, 'error');
    } finally {
      button.disabled = false;
    }
  });
  document.querySelector('#clear-encoding').addEventListener('click', () => {
    encodingInput.value = '';
    encodingOutput.value = '';
    setStatus(encodingStatus, (zh ? '输入和结果已清空。' : "Input and output cleared."));
    encodingInput.focus();
  });
  document.querySelector('#copy-encoding').addEventListener('click', () => copyText(encodingOutput.value, encodingStatus));

  const timestampInput = document.querySelector('#timestamp-input');
  const timestampStatus = document.querySelector('#timestamp-status');
  const timestampResults = document.querySelector('#timestamp-results');
  function renderTimestamp(milliseconds, sourceUnit) {
    if (!Number.isFinite(milliseconds) || Math.abs(milliseconds) > 8.64e15) throw new Error((zh ? '时间戳超出可显示范围。' : "Timestamp outside the supported range."));
    const date = new Date(milliseconds);
    if (Number.isNaN(date.valueOf())) throw new Error((zh ? '无法解析这个时间戳。' : "Could not parse this timestamp."));
    document.querySelector('#timestamp-iso').textContent = date.toISOString();
    document.querySelector('#timestamp-local').textContent = date.toLocaleString(document.documentElement.lang, { dateStyle: 'full', timeStyle: 'long' });
    document.querySelector('#timestamp-seconds').textContent = String(Math.floor(milliseconds / 1000));
    document.querySelector('#timestamp-milliseconds').textContent = String(Math.trunc(milliseconds));
    timestampResults.hidden = false;
    setStatus(timestampStatus, (zh ? '按 ' : "Interpreted as ") + sourceUnit + (zh ? ' 解析。' : "."), 'success');
  }
  document.querySelector('#convert-timestamp').addEventListener('click', () => {
    const raw = timestampInput.value.trim();
    const value = Number(raw);
    if (!raw || !Number.isSafeInteger(value)) {
      timestampResults.hidden = true;
      setStatus(timestampStatus, (zh ? '请输入安全范围内的整数时间戳。' : "Enter an integer timestamp within the safe range."), 'error');
      return;
    }
    const unit = document.querySelector('#timestamp-unit').value;
    const isMilliseconds = unit === 'milliseconds' || (unit === 'auto' && Math.abs(value) >= 1e12);
    try { renderTimestamp(isMilliseconds ? value : value * 1000, isMilliseconds ? (zh ? '毫秒' : "milliseconds") : (zh ? '秒' : "seconds")); }
    catch (error) { timestampResults.hidden = true; setStatus(timestampStatus, error.message, 'error'); }
  });
  document.querySelector('#timestamp-input').value = String(Math.floor(Date.now() / 1000));
  document.querySelector('#convert-timestamp').click();
  document.querySelector('#copy-timestamp').addEventListener('click', () => copyText(document.querySelector('#timestamp-iso').textContent, timestampStatus));
  document.querySelector('#date-to-timestamp').addEventListener('click', () => {
    const value = document.querySelector('#date-input').value;
    const status = document.querySelector('#date-status');
    const milliseconds = value ? new Date(value).getTime() : Number.NaN;
    if (!Number.isFinite(milliseconds)) { setStatus(status, (zh ? '请选择有效的本地日期时间。' : "Choose a valid local date and time."), 'error'); return; }
    setStatus(status, (zh ? 'Unix 秒：' : "Unix seconds ") + Math.floor(milliseconds / 1000) + (zh ? ' · Unix 毫秒：' : " · Unix milliseconds ") + Math.trunc(milliseconds), 'success');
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
    setStatus(document.querySelector('#text-status'), (zh ? '处理完成；输入框已更新。' : "Done. The editor has been updated."), 'success');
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
    setStatus(document.querySelector('#uuid-status'), (zh ? '已生成 ' : "Generated ") + amount + (zh ? ' 个 UUID v4。' : amount === 1 ? ' UUID v4 value.' : ' UUID v4 values.'), 'success');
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
    if (!groups.length) throw new Error((zh ? '至少选择一个字符集。' : "Choose at least one character set."));
    const length = Number(passwordLength.value);
    if (groups.length > length) throw new Error((zh ? '当前密码长度不足以包含全部已选字符集。' : "Increase the password length to include every selected character set."));
    const characters = groups.map((group) => group[randomIndex(group.length)]);
    const pool = groups.join('');
    while (characters.length < length) characters.push(pool[randomIndex(pool.length)]);
    for (let index = characters.length - 1; index > 0; index -= 1) {
      const swap = randomIndex(index + 1);
      [characters[index], characters[swap]] = [characters[swap], characters[index]];
    }
    passwordOutput.value = characters.join('');
    setStatus(document.querySelector('#password-status'), (zh ? '已按所选字符集生成 ' : "Generated a ") + length + (zh ? ' 位密码。' : "‑character password using the selected sets."), 'success');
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
    if (pattern.length > 300 || text.length > 12000) { setStatus(status, (zh ? '表达式上限为 300 字符，测试文本上限为 12,000 字符。' : "Use at most 300 characters for the pattern and 12,000 for the test text."), 'error'); return; }
    if (!/^[gimsuv]*$/.test(flags) || new Set(flags).size !== flags.length || (flags.includes('u') && flags.includes('v'))) {
      setStatus(status, (zh ? 'flags 仅支持 g、i、m、s、u、v，且每个字母只能出现一次。' : "Use each supported flag at most once (g, i, m, s, u, v)."), 'error'); return;
    }
    try {
      regexWorker = new Worker(new URL('./regex-worker.js', toolScriptUrl));
    } catch {
      setStatus(status, (zh ? '浏览器未能启动正则 Worker。' : "Your browser could not start the regex worker."), 'error'); return;
    }
    regexWorker.addEventListener('message', (event) => {
      const data = event.data;
      stopRegexWorker();
      if (!data.ok) { setStatus(status, data.error, 'error'); return; }
      document.querySelector('#regex-summary').textContent = data.matches.length
        ? (zh ? '找到 ' : "Found ") + data.matches.length + (zh ? ' 个匹配' : data.matches.length === 1 ? ' match' : ' matches') + (data.truncated ? (zh ? '（最多显示 100 个）' : " (showing the first 100)") : '')
        : (zh ? '没有匹配项。' : "No matches.");
      data.matches.forEach((match, index) => {
        const item = document.createElement('li');
        const code = document.createElement('code');
        code.textContent = match.value || (zh ? '(空匹配)' : "(empty match)");
        const position = document.createElement('span');
        position.textContent = (zh ? ' · 索引 ' : " · index ") + match.index + '–' + match.end;
        item.append(document.createTextNode((index + 1) + '. '), code, position);
        if (match.groups.length) {
          const groups = document.createElement('span');
          groups.className = 'match-groups';
          groups.textContent = (zh ? '捕获组：' : "Capture groups · ") + JSON.stringify(match.groups);
          item.append(groups);
        }
        target.append(item);
      });
      result.hidden = false;
      setStatus(status, (zh ? '正则计算在浏览器 Worker 中完成。' : "Test completed in a browser worker."), 'success');
    }, { once: true });
    regexWorker.addEventListener('error', () => {
      stopRegexWorker();
      setStatus(status, (zh ? '正则 Worker 执行失败。' : "The regex worker failed."), 'error');
    }, { once: true });
    regexTimer = setTimeout(() => {
      stopRegexWorker();
      setStatus(status, (zh ? '计算超过 800 毫秒，已终止本次匹配。请缩短输入或调整表达式。' : "The test stopped after 800 ms. Shorten the input or adjust the pattern."), 'error');
    }, 800);
    regexWorker.postMessage({ pattern, flags, text, zh });
  });
  document.querySelector('#clear-regex').addEventListener('click', () => {
    stopRegexWorker();
    document.querySelector('#regex-pattern').value = '';
    document.querySelector('#regex-input').value = '';
    document.querySelector('#regex-result').hidden = true;
    setStatus(document.querySelector('#regex-status'), (zh ? '已清空。' : "Cleared."));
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
    if (file.size > 20 * 1024 * 1024) { setStatus(imageStatus, (zh ? '图片文件需要小于 20 MB。' : "Choose a file smaller than 20 MB."), 'error'); return; }
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setStatus(imageStatus, (zh ? '请选择 PNG、JPEG 或 WebP 文件。' : "Select a PNG, JPEG or WebP file."), 'error'); return; }
    try {
      const bitmap = await createImageBitmap(file);
      if (bitmap.width * bitmap.height > 24000000) { bitmap.close(); setStatus(imageStatus, (zh ? '原图像素总数需要少于 24,000,000。' : "The source must be under 24 megapixels."), 'error'); return; }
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
      setStatus(imageStatus, (zh ? '图片已读取到当前浏览器。' : "Image loaded locally."), 'success');
    } catch {
      setStatus(imageStatus, (zh ? '浏览器无法读取这张图片。' : "Your browser could not read this image."), 'error');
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
      setStatus(imageStatus, (zh ? '输出尺寸需为 1–8,000 像素，像素总数需少于 24,000,000。' : "Use a size from 1 to 8,000 pixels, with fewer than 24 million pixels in total."), 'error'); return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) { setStatus(imageStatus, (zh ? '浏览器无法创建 Canvas。' : "Your browser could not create a canvas."), 'error'); return; }
    if (document.querySelector('#image-format').value === 'image/jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
    }
    context.drawImage(imageBitmap, 0, 0, width, height);
    const type = document.querySelector('#image-format').value;
    canvas.toBlob((blob) => {
      if (!blob) { setStatus(imageStatus, (zh ? '浏览器无法生成结果文件。' : "Your browser could not create the file."), 'error'); return; }
      revokeImageUrl(resultImageUrl);
      resultImageUrl = URL.createObjectURL(blob);
      const preview = document.querySelector('#image-result-preview');
      preview.src = resultImageUrl;
      preview.hidden = false;
      document.querySelector('#image-placeholder').hidden = true;
      const ratio = Math.round((1 - blob.size / imageFile.size) * 100);
      const change = ratio >= 0 ? (zh ? '减少 ' : "Reduced by ") + ratio + '%' : (zh ? '增加 ' : "Increased by ") + Math.abs(ratio) + '%';
      document.querySelector('#image-result-info').textContent = width + ' × ' + height + ' · ' + formatBytes(blob.size) + ' · ' + change;
      const link = document.querySelector('#download-image');
      const extension = blob.type === 'image/jpeg' ? 'jpg' : blob.type.split('/')[1] || 'png';
      const baseName = imageFile.name.replace(/\.[^.]+$/, '');
      link.href = resultImageUrl;
      link.download = baseName + '-resized.' + extension;
      link.hidden = false;
      setStatus(imageStatus, (zh ? '处理完成，结果按 ' : "Done. Exported as ") + blob.type + (zh ? ' 导出。' : "."), 'success');
    }, type, Number(quality.value) / 100);
  });
  window.addEventListener('pagehide', () => {
    revokeImageUrl(originalImageUrl);
    revokeImageUrl(resultImageUrl);
    imageBitmap?.close();
  });
}

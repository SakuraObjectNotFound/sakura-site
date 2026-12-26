// Text inputs are never evaluated. Keep expansion limits independent of the form.
const MAX_RESULT = 500_000;
const MAX_TEXT = 100_000;

function check(ok, t, cn, en) {
  if (!ok) throw new Error(t(cn, en));
}
function input(value, t, max = MAX_TEXT, optional = false) {
  check(typeof value === 'string' && (optional || value.trim()), t, '请先输入内容。', 'Enter some text first.');
  check(value.length <= max, t, '请将输入缩短到 ' + max + ' 个字符以内。', 'Shorten the input to ' + max + ' characters or fewer.');
  return value.replace(/\r\n?/g, '\n');
}
function choose(value, valid, t) {
  check(valid.includes(value), t, '请重新选择处理方式。', 'Choose a valid option.');
  return value;
}
function integer(value, min, max, t) {
  check(Number.isInteger(value) && value >= min && value <= max, t,
    '请输入 ' + min + ' 到 ' + max + ' 之间的整数。', 'Enter an integer from ' + min + ' to ' + max + '.');
  return value;
}
function budget(length, t) {
  check(length <= MAX_RESULT, t, '展开后的结果过长，请减少输入或缩短模板。', 'The result is too large. Use less text or a shorter template.');
}
function entries(value, t, max = 5000) {
  const rows = value.split('\n');
  if (rows.at(-1) === '') rows.pop();
  check(rows.length <= max, t, '最多处理 ' + max + ' 行。', 'Use up to ' + max + ' lines.');
  return rows;
}
function result(text, name, summary) {
  return { text, name, summary };
}
function listWords(value, t) {
  return [...new Set(entries(input(value ?? '', t, 5000, true), t, 100).map(s => s.trim()).filter(Boolean))];
}

let lastConversion;
async function convertChinese(v, t) {
  const text = input(v.text, t, 50_000);
  const direction = choose(v.direction, ['cn-tw','cn-twp','cn-hk','tw-cn','twp-cn','hk-cn'], t);
  if (lastConversion?.direction !== direction) {
    const { Converter } = await import('opencc-js');
    const [from, to] = direction.split('-');
    lastConversion = { direction, convert: Converter({ from, to }) };
  }
  return { text: lastConversion.convert(text), name: 'chinese.txt' };
}

async function romanize(v, t) {
  const source = input(v.text, t, 8000);
  const mode = choose(v.mode, ['symbol','num','none','initials'], t);
  check(/\p{Script=Han}/u.test(source), t, '请输入含汉字的文本。', 'Include some Chinese characters.');
  const { pinyin } = await import('pinyin-pro');
  // Process runs, not individual characters: polyphonic words need their context.
  const text = source.replace(/\p{Script=Han}+/gu, run => {
    if (mode === 'initials') return pinyin(run, { type: 'array', pattern: 'first', toneType: 'none' }).join('');
    return pinyin(run, { toneType: mode });
  });
  return { text, name: 'pinyin.txt' };
}

function visitLines(source, visit) {
  let fence;
  return source.split('\n').map((line, index) => {
    const marker = line.match(/^ {0,3}(\x60{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
      return line;
    }
    if (marker) {
      fence = marker[1];
      return line;
    }
    return visit(line, index + 1);
  });
}

function spacing(v, t) {
  const source = input(v.text, t);
  const gap = choose(v.mode, ['space', 'join'], t) === 'space' ? ' ' : '';
  // Never collapse tabs, indentation, line breaks or spaces within a Latin phrase.
  const format = part => part
    .replace(/(\p{Script=Han}) *(?=[A-Za-z0-9])/gu, '$1' + gap)
    .replace(/([A-Za-z0-9]) *(?=\p{Script=Han})/gu, '$1' + gap);
  const protectedPart = /(\x60[^\x60]*\x60|(?:https?:\/\/|www\.)[^\s<>\x60，。！？；、）]+)/giu;
  const text = visitLines(source, line => line.split(protectedPart).map((part, i) => i % 2 ? part : format(part)).join('')).join('\n');
  return { text, name: 'typeset.txt' };
}

function redact(v, t) {
  const text = input(v.text, t, 50_000);
  const custom = listWords(v.custom, t);
  check(v.email || v.phone || v.identity || custom.length, t, '勾选一种格式，或填入要遮盖的文字。', 'Select a pattern or enter text to hide.');
  // Compute a union over the original input. Overlapping terms must not expose a suffix.
  const mask = new Uint8Array(text.length);
  let work = 0;
  function cover(start, length) {
    work += length;
    check(work <= 2_000_000, t, '匹配过于密集，请减少自定义词或缩短文本。', 'Too many overlapping matches. Use fewer terms or a shorter text.');
    mask.fill(1, start, start + length);
  }
  function mark(pattern) {
    for (const m of text.matchAll(pattern)) cover(m.index, m[0].length);
  }
  if (v.email) mark(/(?<![\w.!#$%&'*+/=?^_\x60{|}~-])[\w.!#$%&'*+/=?^_\x60{|}~-]+@[\w-]+(?:\.[\w-]+)+/g);
  if (v.phone) mark(/(?<!\d)(?:(?:\+?86|0086)[ -]?)?1[3-9]\d[ -]?\d{4}[ -]?\d{4}(?!\d)/g);
  if (v.identity) mark(/(?<!\d)\d{17}[\dXx](?!\d)/g);
  for (const term of custom) {
    for (let i = text.indexOf(term); i !== -1; i = text.indexOf(term, i + 1)) cover(i, term.length);
  }
  let start = 0;
  const parts = [];
  for (let i = 0; i < mask.length;) {
    if (!mask[i]) { i++; continue; }
    parts.push(text.slice(start, i), t('【已遮盖】', '[REDACTED]'));
    while (mask[i]) i++;
    start = i;
  }
  const count = parts.length / 2;
  parts.push(text.slice(start));
  return result(parts.join(''), 'redacted.txt', t('遮盖 ' + count + ' 处，分享前请逐行复查。', count + ' masked spans. Review every line before sharing.'));
}

async function markdownTable(v, t) {
  const source = input(v.text, t).replace(/^\uFEFF/, '').replace(/\n$/, '');
  const delimiter = choose(v.delimiter, ['tab', 'comma'], t) === 'tab' ? '\t' : ',';
  const align = choose(v.align, ['left','center','right'], t);
  const { default: Papa } = await import('papaparse');
  const parsed = Papa.parse(source, { delimiter, newline: '\n', preview: 1002 });
  check(!parsed.errors.length, t, '引号不成对，请检查表格。', 'Check the quotation marks in your table.');
  const [headers, ...rows] = parsed.data;
  check(headers?.length >= 2 && headers.every(h => h.trim()) && rows.length, t,
    '首行填至少两个列名，下方要有数据。请核对分隔符。', 'Include at least two named columns and one data row. Check the delimiter.');
  const width = headers.length;
  check(width <= 50 && rows.length <= 1000 && width * rows.length <= 20_000, t,
    '上限为 1000 行、50 列、20000 个数据单元格。', 'Use at most 1,000 rows, 50 columns and 20,000 data cells.');
  const bad = rows.findIndex(row => row.length !== width);
  check(bad < 0, t, '第 ' + (bad+1) + ' 条数据的列数与表头不同。', 'Record ' + (bad+1) + ' has a different width from the header.');
  const escape = cell => cell.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replace(/[\\|*_\x60~[\]]/g, '\\$&').replaceAll('\n','<br>');
  const render = cells => '| ' + cells.join(' | ') + ' |';
  const rule = { left: ':---', center: ':---:', right: '---:' }[align];
  const text = [render(headers.map(escape)), render(headers.map(() => rule)), ...rows.map(row => render(row.map(escape)))].join('\n');
  budget(text.length, t);
  return result(text, 'table.md', t(rows.length + ' 行数据 · ' + width + ' 列', rows.length + ' rows · ' + width + ' columns'));
}

function lineSets(v, t) {
  const operation = choose(v.operation, ['intersection','union','left','right','exclusive'], t);
  function collect(value) {
    const result = new Map();
    for (const line of entries(input(value, t), t)) {
      if (!line.trim()) continue;
      const show = v.trim ? line.trim() : line;
      const key = v.fold ? show.toLowerCase() : show;
      if (!result.has(key)) result.set(key, show);
    }
    return result;
  }
  const a = collect(v.left), b = collect(v.right);
  const lines = [];
  for (const [key, value] of a) {
    if (operation === 'union' || (operation === 'intersection' && b.has(key)) ||
        (['left','exclusive'].includes(operation) && !b.has(key))) lines.push(value);
  }
  if (['right','exclusive','union'].includes(operation)) {
    for (const [key, value] of b) if (!a.has(key)) lines.push(value);
  }
  return result(lines.join('\n'), 'list.txt', 'A ' + a.size + ' · B ' + b.size + t(' · 结果 ', ' · Result ') + lines.length);
}

function replaceMany(v, t) {
  const source = input(v.text, t);
  const rules = new Map();
  entries(input(v.rules, t, 10_000), t, 100).forEach((line, i) => {
    if (!line.trim()) return;
    const pos = line.indexOf('=>');
    const key = line.slice(0, pos).trim();
    check(pos > 0 && key && !rules.has(key), t,
      '第 ' + (i + 1) + ' 行请写成「原词 => 新词」，原词不能重复。',
      'Line ' + (i + 1) + ' needs a unique search term followed by => and its replacement.');
    rules.set(key, line.slice(pos+2).trim());
  });
  const keys = [...rules.keys()].sort((a,b) => b.length - a.length);
  // One pass. A replacement must never trigger a later rule.
  const pattern = new RegExp(keys.map(key => key.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g, '\\$&')).join('|'), 'gu');
  let size = source.length, count = 0;
  const text = source.replace(pattern, key => {
    const value = rules.get(key);
    size += value.length - key.length;
    budget(size, t);
    count++;
    return value;
  });
  return result(text, 'replaced.txt', t('替换 ' + count + ' 处', count + ' replacements'));
}

function templateLines(v, t) {
  const source = entries(input(v.text, t), t);
  const template = input(v.template, t, 500);
  const start = integer(v.start, 0, 999_999, t);
  const pad = integer(v.pad, 1, 8, t);
  const allowed = /\{(line|n|[1-9]\d?)\}/g;
  check(template.match(allowed), t, '模板至少要含 {line}、{n} 或列号，例如 {1}。', 'Include {line}, {n} or a column such as {1} in your template.');
  const lines = [];
  let size = 0;
  source.forEach((line,i) => {
    if (!line.trim()) return;
    const cells = line.split('\t');
    const number = String(start + lines.length).padStart(pad,'0');
    const value = template.replace(allowed, (key, part) => {
      const field = part === 'line' ? line : part === 'n' ? number : cells[Number(part)-1];
      check(field !== undefined, t, '输入第 ' + (i+1) + ' 行缺少第 ' + part + ' 列。', 'Input line ' + (i+1) + ' has no column ' + part + '.');
      budget(size + field.length, t);
      size += field.length - key.length;
      return field;
    });
    size += template.length + 1;
    budget(size - 1, t);
    lines.push(value);
  });
  return result(lines.join('\n'), 'templated.txt', t('生成 ' + lines.length + ' 条', lines.length + ' items'));
}

function segments(source, type, t) {
  check(typeof Intl.Segmenter === 'function', t, '请使用支持文本分段的新版浏览器。', 'Use a browser with Intl.Segmenter support.');
  return new Intl.Segmenter('zh', { granularity: type }).segment(source);
}
function frequency(v, t) {
  const source = input(v.text, t, 50_000);
  const mode = choose(v.mode, ['word', 'han'], t);
  const limit = integer(v.limit, 1, 300, t);
  const normalize = s => v.fold ? s.toLowerCase() : s;
  const skip = new Set(listWords(v.ignore, t).map(normalize));
  const counts = new Map();
  let total = 0;
  function tally(term) {
    const key = normalize(term);
    if (skip.has(key)) return;
    counts.set(key, (counts.get(key) || 0) + 1);
    total++;
  }
  if (mode === 'han') {
    for (const m of source.matchAll(/\p{Script=Han}/gu)) tally(m[0]);
  } else {
    for (const part of segments(source, 'word', t)) if (part.isWordLike) tally(part.segment);
  }
  check(total > 0, t, '没有可统计的字词，请调整分词方式或忽略词。', 'No terms left to count. Check the mode or excluded words.');
  const headers = [t('字词','Term'),t('次数','Count'),t('占比','Share')];
  const rows = [...counts].sort((a,b) => b[1] - a[1]).slice(0, limit)
    .map(([term, count]) => [term, count, (100 * count / total).toFixed(2) + '%']);
  return {
    ...result([headers,...rows].map(r=>r.join('\t')).join('\n'), 'frequency.tsv',
      t('共 ' + total + ' 次 · ' + counts.size + ' 种，按出现次数排序。', total + ' occurrences · ' + counts.size + ' distinct, ranked by count.')),
    table: { headers, rows }
  };
}

function subtitle(v, t) {
  const source = input(v.text, t, 200_000).replace(/^\uFEFF/, '').trimEnd();
  const format = choose(v.format, ['srt', 'vtt'], t);
  const delta = Math.round(v.offset * 1000);
  check(Number.isFinite(v.offset) && Math.abs(v.offset) <= 86400 && Math.abs(delta - v.offset * 1000) < 1e-7,
    t, '偏移量最多三位小数，范围为 ±86400 秒。', 'Use ±86,400 seconds at most and up to three decimals.');
  const blocks = source.split(/\n[ \t]*\n(?:[ \t]*\n)*/);
  const vtt = /^WEBVTT\b/.test(source);
  if (vtt) {
    check(/^WEBVTT[ \t]*$/.test(blocks.shift()), t,
      'WEBVTT 后请空一行，仅支持无附加信息的字幕。', 'Leave a blank line after WEBVTT. Additional header metadata is unsupported.');
  }
  check(blocks.length >= 1 && blocks.length <= 3000, t, '请输入 1 到 3000 条字幕。', 'Provide 1 to 3,000 cues.');
  function timestamp(ms) {
    const two = n => String(n).padStart(2, '0');
    return two(Math.floor(ms/3600000)) + ':' + two(Math.floor(ms/60000) % 60) + ':' + two(Math.floor(ms/1000) % 60) +
      (format === 'srt' ? ',' : '.') + String(ms % 1000).padStart(3, '0');
  }
  let prev = -1;
  const cues = blocks.map((block, idx) => {
    const lines = block.split('\n');
    const error = t('第 ' + (idx+1) + ' 条字幕', 'Cue ' + (idx+1) + ' ');
    if (/^\d+$/.test(lines[0].trim())) lines.shift();
    const pair = lines.shift()?.trim().split(/[ \t]+-->[ \t]+/);
    if (pair?.length !== 2 || !lines.join('').trim() || lines.some(line => /-->|<\d{2}:\d{2}/.test(line))) {
      throw new Error(error + t('缺少时间、正文或含不支持的标记。', 'needs valid timing and text without extra markers.'));
    }
    const [start,end] = pair.map(time => {
      const m = time.match(vtt ? /^(?:(\d{2}):)?([0-5]\d):([0-5]\d)\.(\d{3})$/ : /^(\d{2}):([0-5]\d):([0-5]\d),(\d{3})$/);
      if (!m) throw new Error(error + t('时间格式错误，仅支持不带定位参数的 SRT 或 WebVTT。', 'has invalid timing. Use plain SRT or WebVTT without positioning settings.'));
      return Number(m[1] || 0)*3600000 + Number(m[2])*60000 + Number(m[3])*1000 + Number(m[4]) + delta;
    });
    if (start < 0 || end >= 360000000 || start >= end || start < prev) {
      throw new Error(error + t('偏移后越界或顺序有误。时间须在 00 至 99 小时内，结束晚于开始。', 'is out of order or range. Use hours 00–99 with the end after the start.'));
    }
    prev = start;
    return (format === 'srt' ? idx+1 + '\n' : '') + timestamp(start) + ' --> ' + timestamp(end) + '\n' + lines.join('\n');
  });
  const text = (format === 'vtt' ? 'WEBVTT\n\n' : '') + cues.join('\n\n') + '\n';
  return result(text, 'captions.' + format, t('共 ' + cues.length + ' 条字幕', cues.length + ' cues') + ' · ' + (delta > 0 ? '+' : '') + delta + ' ms');
}

function splitText(v, t) {
  const source = input(v.text, t, 50_000);
  const width = integer(v.width, 1, 10_000, t);
  const strategy = choose(v.mode, ['natural', 'fixed'], t);
  const glyphs = Array.from(segments(source, 'grapheme', t), g => g.segment);
  const chunks = [];
  for (let start=0; start < glyphs.length;) {
    let end = Math.min(start + width, glyphs.length);
    if (strategy === 'natural' && end < glyphs.length) {
      for (let i=end; i>start+Math.floor(width/2); i--) {
        if (/[。！？；.!?;\s]/u.test(glyphs[i-1])) { end = i; break; }
      }
    }
    chunks.push(glyphs.slice(start, end).join(''));
    check(chunks.length <= 200, t, '分段超过 200 段，请提高每段字数。', 'Over 200 parts. Increase the part size.');
    start = end;
  }
  const summary = t('共 ' + glyphs.length + ' 个字符，分为 ' + chunks.length + ' 段。', glyphs.length + ' characters · ' + chunks.length + ' parts.');
  const data = result(chunks.join('\n\n'), 'parts.txt', summary);
  if (v.files) {
    check(chunks.length <= 20, t, '单独下载最多 20 段。请增大段长或取消分文件。', 'Limit separate files to 20 parts. Increase the size or turn off separate files.');
    data.files = chunks.map((chunk, i) => ({
      name: 'part-' + String(i+1).padStart(2, '0') + '.txt', blob: new Blob([chunk], { type: 'text/plain;charset=utf-8' })
    }));
  }
  return data;
}

function outline(v, t) {
  const source = input(v.text, t, 200_000);
  const mode = choose(v.mode, ['md', 'numbered'], t);
  const maxLevel = integer(v.depth, 1, 6, t);
  const rows = [];
  visitLines(source, (line, number) => {
    let title = line.trim(), level;
    if (mode === 'md') {
      const md = line.match(/^ {0,3}(#{1,6})[ \t]+(.+)$/);
      if (!md) return;
      level = md[1].length;
      title = md[2].trimEnd().replace(/(?<=[ \t])#+$/, '').trim();
    } else {
      if (/^(?:第[〇零一二三四五六七八九十百千万两\d]+[部卷篇章节回]|[一二三四五六七八九十百千]+、|(?:chapter|part)[ \t]+\d+\b)/iu.test(title)) {
        level = /^第[^章节]+节/.test(title) ? 2 : 1;
      } else if (/^[（(][一二三四五六七八九十百千\d]+[）)]/u.test(title)) {
        level = 2;
      } else {
        const m = title.match(/^(\d+(?:\.\d+)*)(?:[.、)]?[ \t]+|、)[^\s]/);
        if (!m) return;
        level = m[1].split('.').length;
      }
    }
    if (!title || level > maxLevel) return;
    check(rows.length < 500, t, '标题超过 500 条，请降低提取层级。', 'Over 500 headings. Reduce the depth.');
    rows.push([number, level, title]);
  });
  check(rows.length, t, '没有匹配的标题，请核对标题格式和层级。', 'No matching headings. Check the format and depth.');
  const text = rows.map(([,level,title]) => '  '.repeat(level-1) + '- ' + title).join('\n');
  return {
    ...result(text, 'outline.txt', t('提取 ' + rows.length + ' 个标题', rows.length + ' headings')),
    table: { headers:[t('行号','Line'), t('层级','Level'), t('标题','Heading')], rows }
  };
}

/** @returns {import('./types').Tool[]} */
export function tools(zh) {
  const t = (cn, en) => zh ? cn : en;
  const area = (key,label,maxLength=MAX_TEXT,rows=7) => ({key,label,type:'textarea',maxLength,rows,wide:true});
  const text = (length, rows) => area('text', t('原文','Text'),length,rows);
  const select = (key,label,options) => ({key,label,type:'select',value:options[0][0],options});
  const number = (key,label,value,min,max,step=1) => ({key,label,type:'number',value,min,max,step});
  const flag = (key,label,value=true) => ({key,label,type:'checkbox',value,optional:true});
  const essay = t('今天在重庆，明天去长沙。\n银行九点开门。','重庆银行，早上好！\nWalk along 长江路.');
  return [
    {
      id:'chinese-convert', category:'text', icon:'languages',
      title:t('简繁体转换','Simplified and traditional Chinese'),
      description:t('切换简体、台湾繁体与香港繁体，可选择转换台湾惯用词。','Convert between simplified and traditional Chinese, with optional Taiwan vocabulary.'),
      keywords:'简繁 繁简 简体 繁体 台湾 香港 OpenCC traditional simplified Chinese Taiwan Hong Kong',
      action:t('转换汉字','Convert text'),
      fields:[text(50_000),select('direction',t('转换方向','Direction'),[
        ['cn-tw',t('简体 → 台湾繁体','Simplified → Taiwan traditional')],
        ['cn-twp',t('简体 → 台湾繁体及惯用词','Simplified → Taiwan, including vocabulary')],
        ['cn-hk',t('简体 → 香港繁体','Simplified → Hong Kong traditional')],
        ['tw-cn',t('台湾繁体 → 简体','Taiwan traditional → simplified')],
        ['twp-cn',t('台湾繁体及惯用词 → 简体','Taiwan → simplified, including vocabulary')],
        ['hk-cn',t('香港繁体 → 简体','Hong Kong traditional → simplified')]
      ])],
      note:t('本地使用 OpenCC 词典。姓名、地名和专业用词请对照原文复核。','Uses local OpenCC dictionaries. Check names, places and specialist terms against the original.'),
      sample:{text:'在线阅读软件更新了，鼠标移到标题上即可预览。', direction:'cn-twp'},
      run:v=>convertChinese(v,t)
    },
    {
      id:'pinyin', category:'text', icon:'whole-word',
      title:t('汉字转拼音','Chinese to pinyin'),
      description:t('生成带声调、数字声调、无调拼音或首字母，保留标点和换行。','Get tone marks, tone numbers, plain pinyin or initials while keeping punctuation and line breaks.'),
      keywords:'拼音 拼读 首字母 声调 汉语 转写 romanization tones initials Chinese pinyin',
      action:t('生成拼音','Get pinyin'),
      fields:[text(8000),select('mode',t('声调和缩写','Style'),[
        ['symbol',t('声调符号','Tone marks')],['num',t('数字声调','Tone numbers')],
        ['none',t('无声调','No tones')],['initials',t('首字母','Initials')]
      ])],
      note:t('按相邻汉字判断读音。人名和多音字请人工校对。','Readings depend on adjacent characters. Check names and characters with several pronunciations.'),
      sample:{text:essay,mode:'symbol'},run:v=>romanize(v,t)
    },
    {
      id:'cjk-spacing', category:'text', icon:'space',
      title:t('中英文混排空格','Chinese and Latin spacing'),
      description:t('在汉字与英文字母、数字之间补一个空格，或去掉多余间隔。','Add or remove space where Chinese meets Latin letters or digits.'),
      keywords:'混排 排版 空格 半角 自动 spacing typography CJK English Chinese numbers',
      action:t('整理空格','Adjust spacing'),
      fields:[text(),select('mode',t('交界处','At each boundary'),[
        ['space',t('留一个空格','One space')],['join',t('不留空格','No space')]
      ])],
      note:t('保留缩进、制表符和换行，跳过常见网址、单反引号片段及围栏代码块。','Keeps indentation, tabs and line breaks. Skips common URLs, single-backtick spans and fenced code.'),
      sample:{text:'用Java写的第1个项目，支持HTTP和JSON。\n查看 https://example.org/docs/章节1。',mode:'space'},
      run:v=>spacing(v,t)
    },
    {
      id:'redact', category:'office', icon:'eye-off',
      title:t('敏感文本打码','Mask sensitive text'),
      description:t('分享工单或截图前，遮盖常见邮箱、内地手机号、身份证号和指定词。','Hide common emails, mainland Chinese mobile and ID numbers, and custom terms before sharing.'),
      keywords:'打码 脱敏 隐私 匿名 遮挡 邮箱 手机 个人信息 mask privacy email PII redact',
      action:t('遮盖匹配内容','Mask matches'),
      fields:[text(50_000,5),flag('email',t('常见邮箱','Common email addresses')),flag('phone',t('内地手机号','Mainland China mobiles')),
        flag('identity',t('18 位身份证号','18-character Chinese IDs')),
        {...area('custom',t('额外遮盖的原文，每行一个','Additional exact terms, one per line'),5000,3),optional:true}],
      note:t('仅按常见格式匹配，不能保证识别全部隐私。姓名、地址等请另填，分享前复查结果。','Pattern matching can miss personal details. Enter names or addresses separately and review before sharing.'),
      sample:{text:'联系人：小林\n电话：138 0000 0000\n邮箱：editor@example.org',custom:'小林',email:true,phone:true,identity:true},
      run:v=>redact(v,t)
    },
    {
      id:'markdown-table', category:'office', icon:'table-2',
      title:t('Markdown 表格生成','Markdown table generator'),
      description:t('粘贴电子表格或 CSV，首行作表头，生成对齐的 Markdown 表格。','Turn spreadsheet cells or CSV into a Markdown table with a header row and alignment.'),
      keywords:'Excel Markdown CSV TSV 表格 对齐 制表符 文档 clipboard spreadsheet paste',
      action:t('生成表格','Create table'),
      fields:[area('text',t('含表头的数据','Data with headers')),
        select('delimiter',t('分隔符','Separator'),[['tab',t('制表符 · 表格粘贴','Tab · pasted cells')],['comma',t('逗号 · CSV','Comma · CSV')]]),
        select('align',t('列对齐','Alignment'),[['left',t('左对齐','Left')],['center',t('居中','Center')],['right',t('右对齐','Right')]])],
      note:t('保留编号前导零，转义竖线，单元格内换行转为 <br>。最多 1000 行数据。','Keeps leading zeroes, escapes pipes and converts cell line breaks to <br>. Up to 1,000 records.'),
      sample:{text:t('编号\t任务\t进度\n001\t校对 | 中文\t完成\n002\t英文排版\t待办','ID\tTask\tStatus\n001\tReview | Chinese\tDone\n002\tEnglish layout\tTo do'),
        delimiter:'tab',align:'left'},
      run:v=>markdownTable(v,t)
    },
    {
      id:'line-sets', category:'text', icon:'group',
      title:t('两份名单交并差','Compare two lists'),
      description:t('找出共有项、漏掉的名字，或把两份名单合成一份。','Find common or missing entries, or merge both lists.'),
      keywords:'名单 交集 并集 差集 对称差 去重 名单核对 list sets intersection union difference',
      action:t('核对名单','Compare lists'),
      fields:[area('left',t('名单 A，每行一项','List A, one entry per line'),MAX_TEXT,4),
        area('right',t('名单 B，每行一项','List B, one entry per line'),MAX_TEXT,4),
        select('operation',t('保留哪些项','Keep'),[
          ['intersection',t('两边都有','In both')],['left',t('仅 A 有','Only in A')],['right',t('仅 B 有','Only in B')],
          ['exclusive',t('只出现于一边','In exactly one list')],['union',t('合并两份名单','All entries')]
        ]),
        flag('trim',t('去掉行首尾空白','Trim each entry')),flag('fold',t('忽略大小写','Ignore case'),false)],
      note:t('每份最多 5000 行。跳过空行、重复项，按 A 再 B 首次出现的顺序保留。','Up to 5,000 lines each. Skips blank and duplicate entries. Keeps the first occurrence, starting with A.'),
      sample:{left:'A-021\nA-017\nA-021\nA-023',right:'A-023\nA-021\nA-019',operation:'intersection',trim:true,fold:false},
      run:v=>lineSets(v,t)
    },
    {
      id:'batch-replace', category:'text', icon:'replace-all',
      title:t('多词批量替换','Batch find and replace'),
      description:t('同时改多个词。遇到重叠时，从左向右优先匹配长词。','Apply multiple edits in one pass. The longest match wins at each position.'),
      keywords:'查找 批量 替换 词表 术语 删除 search replace dictionary literal terms',
      action:t('批量替换','Replace terms'),
      fields:[text(MAX_TEXT,5),area('rules',t('替换规则，每行写「原词 => 新词」','Rules, one “term => replacement” per line'),10_000,4)],
      note:t('最多 100 条。区分大小写，去掉规则两端空白。右边留空即删除，新词不会被再次替换。','Up to 100 case-sensitive rules. Terms are trimmed. Leave the right side blank to delete. Replacements run once.'),
      sample:{text:t('周报（草稿）\n周五上线，周五下午开会。','Weekly report (draft)\nLaunch Friday. Meet Friday afternoon.'),
        rules:t('周五 => 周一\n周五下午 => 周二上午\n（草稿） =>','Friday => Monday\nFriday afternoon => Tuesday morning\n(draft) =>')},
      run:v=>replaceMany(v,t)
    },
    {
      id:'line-template', category:'office', icon:'list-ordered',
      title:t('逐行套用模板','Apply a template to rows'),
      description:t('用整行、表格列和连续编号，批量写标签、清单或通知。','Create labels, lists or messages from spreadsheet columns and sequential numbers.'),
      keywords:'模板 序号 补零 标签 通知 拼接 多行 Excel 行格式化 template numbering rows merge labels',
      action:t('套用模板','Apply template'),
      fields:[text(MAX_TEXT,5),area('template',t('模板','Template'),500,3),number('start',t('起始编号','First number'),1,0,999999),
        number('pad',t('编号最少位数','Minimum digits'),2,1,8)],
      note:t('每行一条，最多 5000 行，跳过空行。{n} 是编号，{line} 是整行，{1} 至 {99} 代表制表符分隔的列。','Up to 5,000 lines. Blank lines are skipped. Use {n} for the number, {line} for the row, or {1} to {99} for tab-separated columns.'),
      sample:{text:t('小林\t周三 14:30\n小周\t周五 10:00','Sam\tWed 14:30\nAmy\tFri 10:00'),
        template:t('{n} · {1}，请在 {2} 到前台签到。','{n} · {1}, please check in at reception on {2}.'),start:1,pad:2},
      run:v=>templateLines(v,t)
    },
    {
      id:'word-frequency', category:'text', icon:'chart-no-axes-column',
      title:t('字词频率统计','Word frequency'),
      description:t('列出常用词或单个汉字，按出现次数排序，查看占比。','Rank words or individual Han characters by count and share of the text.'),
      keywords:'词频 词汇 高频词 字频 分词 占比 重复词 停用词 keyword frequency count stop words',
      action:t('统计词频','Count terms'),
      fields:[text(50_000,5),select('mode',t('统计单位','Count by'),[['word',t('词语','Word')],['han',t('单个汉字','Individual Han character')]]),
        number('limit',t('显示前几项','Show top'),30,1,300),flag('fold',t('忽略大小写','Ignore case')),
        {...area('ignore',t('忽略词，每行一个','Exclude terms, one per line'),5000,3),optional:true}],
      note:t('可忽略最多 100 个词，占比按过滤后的总次数计算。分词结果可能随浏览器而异。','Exclude up to 100 terms. Shares use all occurrences after exclusions. Word boundaries can vary by browser.'),
      sample:{text:t('站台上，雨落在伞上。雨停了，站台上只剩一把伞。','The train is late. The last train left the station, and the station is quiet.'),
        ignore:t('上\n了','the\nis\nand'),mode:'word',fold:true,limit:30},
      run:v=>frequency(v,t)
    },
    {
      id:'subtitle', category:'media', icon:'captions',
      title:t('字幕时间轴与格式转换','Shift and convert subtitles'),
      description:t('识别 SRT 或 WebVTT，整段提前或延后，转换并重新编号。','Detect SRT or WebVTT, shift every cue and export to either format.'),
      keywords:'字幕 校正 提前 偏移 轴 延迟 字幕转换 srt vtt webvtt subtitles offset delay sync',
      action:t('生成字幕','Generate subtitles'),
      fields:[area('text',t('SRT 或 WebVTT 字幕','SRT or WebVTT captions'),200_000,8),
        select('format',t('导出格式','Output format'),[['srt','SRT'],['vtt','WebVTT']]),
        number('offset',t('偏移秒数，正数延后、负数提前','Offset in seconds, positive delays and negative advances'),0,-86400,86400,0.001)],
      note:t('限 3000 条普通字幕，使用两位小时数。SRT 重新编号，WebVTT 不输出编号。不处理定位、样式块或自定义标识。','Up to 3,000 plain cues with two-digit hours. SRT is renumbered, WebVTT unnumbered. No cue settings, style blocks or custom IDs.'),
      sample:{text:'1\n00:00:01,200 --> 00:00:03,450\n'+t('列车即将进站。','The train is arriving.')+
        '\n\n2\n00:00:04,000 --> 00:00:06,000\n'+t('请带好随身物品。','Take your belongings with you.'),offset:-0.25,format:'vtt'},
      run:v=>subtitle(v,t)
    },
    {
      id:'split-text', category:'text', icon:'split',
      title:t('长文分段','Split long text'),
      description:t('按字数拆成长短可控的段落，保留组合表情和字母重音。','Split text into smaller parts without breaking emoji or accented characters.'),
      keywords:'长文 分段 分割 拆分 字数 字符 文案 长文本 chunk split text grapheme emoji',
      action:t('拆分原文','Split text'),
      fields:[text(50_000),number('width',t('每段最多字符数','Maximum characters per part'),300,1,10_000),
        select('mode',t('分段方式','Split at'),[['natural',t('优先在标点或空白处','Prefer punctuation or whitespace')],['fixed',t('固定字符数','Exact character limit')]]),
        flag('files',t('同时生成独立文本文件','Also create separate text files'),false)],
      note:t('空白和换行计入字数。合并预览用空行分段，最多 200 段。分文件最多 20 段。','Spaces and line breaks count. A blank line separates parts in the preview. Up to 200 parts, or 20 as separate files.'),
      sample:{text:t('周六去河边走走吧。带上相机，记得给电池充电。📷\n桥头的小店早上八点开门。','Let’s walk by the river on Saturday. Bring a camera and charge the battery. 📷\nThe café opens at eight.'),
        width:zh ? 14 : 38,mode:'natural',files:true},
      run:v=>splitText(v,t)
    },
    {
      id:'outline', category:'office', icon:'list-tree',
      title:t('文档目录提取','Extract a document outline'),
      description:t('提取 Markdown 标题或带编号的章节，同时标明行号和层级。','Extract Markdown headings or numbered sections, with line numbers and levels.'),
      keywords:'大纲 目录 提取 标题 层级 章节 行号 markdown TOC headings outline chapters',
      action:t('提取目录','Extract outline'),
      fields:[area('text',t('文档正文','Document text'),200_000,9),
        select('mode',t('标题格式','Heading format'),[['md',t('Markdown · # 标题','Markdown · # Heading')],['numbered',t('编号 · 第一章 / 1.2 标题','Numbered · Chapter 1 / 1.2 Heading')]]),
        number('depth',t('最多提取到第几级','Maximum depth'),3,1,6)],
      note:t('跳过围栏代码块，最多 500 条标题。编号模式也可能匹配有序列表，请按行号复核。','Ignores fenced code blocks. Up to 500 headings. Numbered lists can also match, so check the line numbers.'),
      sample:{text:t('# 周末读书会\n## 时间与地点\n周日上午十点，市图书馆。\n## 阅读材料\n### 选读篇目\n## 讨论问题',
        '# Weekend book club\n## Time and place\nSunday at the library, 10 a.m.\n## Reading list\n### Optional reading\n## Discussion'),mode:'md',depth:3},
      run:v=>outline(v,t)
    }
  ];
}

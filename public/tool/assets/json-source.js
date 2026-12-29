// Validate syntax, then format the original tokens. Parsed numbers can lose digits.
function formatJSONSource(source, indent, sort, zh) {
  JSON.parse(source);
  const tokens = /"(?:[^"\\]|\\.)*"|[{}[\],:]|[^\s{}[\],:"]+/g;
  const next = () => tokens.exec(source)[0];
  const gap = indent ? ' ' : '';
  let duplicate = -1;
  let padding = 0;
  function newline(depth) {
    if (!indent) return '';
    padding += depth * indent + 1;
    if (padding > 16_000_000) throw new RangeError();
    return '\n' + ' '.repeat(depth * indent);
  }
  function read(token, depth) {
    if (token !== '[' && token !== '{') return token;
    if (depth > 128) throw new RangeError();
    const object = token === '{';
    const end = object ? '}' : ']';
    let current = next();
    if (current === end) return token + end;
    const entries = [];
    const keys = object ? new Set() : null;
    while (true) {
      let key = '', prefix = '';
      if (object) {
        key = JSON.parse(current);
        if (duplicate < 0 && keys.has(key)) duplicate = tokens.lastIndex - current.length;
        keys.add(key);
        prefix = current + ':' + gap;
        next(); // colon
        current = next();
      }
      entries.push({key, text: newline(depth + 1) + prefix + read(current, depth + 1)});
      if (next() === end) break;
      current = next();
    }
    if (sort && object) entries.sort((a, b) => a.key.localeCompare(b.key));
    return token + entries.map(entry => entry.text).join(',') + newline(depth) + end;
  }
  let text;
  try {
    text = read(next(), 0);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    throw new Error(zh ? '嵌套过深或缩进过长，请分段处理。' : 'Too much nesting or indentation. Try a smaller section.');
  }
  let warning = '';
  if (duplicate >= 0) {
    const before = source.slice(0, duplicate);
    const line = before.split('\n').length, column = before.length - before.lastIndexOf('\n');
    warning = zh ? '第 ' + line + ' 行第 ' + column + ' 列有重复键，其他工具可能只保留最后一项。'
      : 'Duplicate key at line ' + line + ', column ' + column + '. Other tools may keep only the last value.';
    if (sort) throw new Error(warning + (zh ? '已停止排序。' : ' Sorting cancelled.'));
  }
  return {text, warning};
}

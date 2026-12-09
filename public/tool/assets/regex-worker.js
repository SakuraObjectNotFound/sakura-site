self.addEventListener('message', (event) => {
  const { pattern, flags, text } = event.data || {};
  try {
    if (typeof pattern !== 'string' || typeof text !== 'string' || pattern.length > 300 || text.length > 12000) {
      throw new Error('输入超过正则工具的长度范围。');
    }
    if (!/^[gimsuv]*$/.test(flags) || new Set(flags).size !== flags.length || (flags.includes('u') && flags.includes('v'))) {
      throw new Error('flags 组合无效。');
    }
    const executionFlags = flags.includes('g') ? flags : flags + 'g';
    const expression = new RegExp(pattern, executionFlags);
    const matches = [];
    let match;
    let truncated = false;
    while ((match = expression.exec(text)) !== null) {
      if (matches.length === 100) { truncated = true; break; }
      matches.push({
        value: match[0],
        index: match.index,
        end: match.index + match[0].length,
        groups: match.slice(1).map((value) => value ?? null),
      });
      if (match[0] === '') {
        const point = text.codePointAt(expression.lastIndex);
        expression.lastIndex += expression.unicode && point > 0xffff ? 2 : 1;
      }
    }
    self.postMessage({ ok: true, matches, truncated });
  } catch (error) {
    self.postMessage({ ok: false, error: '表达式错误：' + error.message });
  }
});

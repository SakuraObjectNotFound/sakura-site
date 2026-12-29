// Canonical coefficient and exponent. Never expand large exponents into zeroes.
export function decimalKey(raw) {
  const [base, exponent='0'] = raw.toLowerCase().split('e');
  const fraction = base.split('.')[1]?.length || 0;
  const digits = base.replace('-', '').replace('.', '').replace(/^0+/, '');
  if (!digits) return '0';
  if (exponent.replace(/^[+-]?0*/, '').length > 8) return null;
  let end = digits.length;
  while (digits[end-1] === '0') end--;
  const power = Number(exponent) - fraction + digits.length - end;
  return (base.startsWith('-') ? '-' : '') + digits.slice(0,end) + (power ? 'e'+power : '');
}

export function checkDecimal(raw, value, t, where) {
  if (!Number.isFinite(value) || Number.isInteger(value) && !Number.isSafeInteger(value))
    throw new Error(where+t('数值超出安全范围，请给长编号加引号。','Unsafe number. Quote long IDs.'));
  if (decimalKey(raw)!==decimalKey(String(value)))
    throw new Error(where+t('转换会损失数字精度。请加引号保留原文。','Conversion would lose precision. Quote the number to keep its exact text.'));
}

// JSON.parse checks the grammar. Read source tokens before trusting the parsed values.
export function checkedJSON(source, t, compare=false) {
  const value = JSON.parse(source);
  const tokens = /"(?:[^"\\]|\\.)*"|[{}[\],:]|[^\s{}[\],:"]+/g;
  const next = ()=>tokens.exec(source)[0];
  const where = token=>{
    const before=source.slice(0,tokens.lastIndex-token.length);
    const lines=before.split(/\r\n?|\n/);
    return t('第 '+lines.length+' 行第 '+(lines.at(-1).length+1)+' 列 · ',
      'Line '+lines.length+', column '+(lines.at(-1).length+1)+' · ');
  };
  function read(token, depth) {
    if (depth>96) throw new Error(t('嵌套过深。','Too many nested levels.'));
    if (token!=='{' && token!=='[') {
      if (token[0]==='"') return compare ? JSON.stringify(JSON.parse(token)) : '';
      if (!/^[-0-9]/.test(token)) return token;
      const key=decimalKey(token);
      if (key===null) throw new Error(where(token)+t('指数过长，请加引号。','Exponent too long. Quote the number.'));
      if (!compare) {
        try { checkDecimal(token, Number(token), t, ''); }
        catch (error) { throw new Error(where(token)+error.message); }
      }
      // Keep ordinary numbers legible when their shortest spelling is exact.
      const short=String(Number(token));
      return compare&&Number.isFinite(Number(token))&&decimalKey(short)===key ? short : key;
    }
    const object=token==='{', end=object?'}':']';
    let item=next();
    if (item===end) return token+end;
    const keys=new Set(), entries=[];
    const pad=compare?'\n'+'  '.repeat(depth+1):'';
    while (true) {
      let prefix='';
      if (object) {
        const key=JSON.parse(item);
        if (keys.has(key)) throw new Error(where(item)+t('重复字段 ','Duplicate key ')+JSON.stringify(key).slice(0,80));
        keys.add(key);
        if (compare) prefix=JSON.stringify(key)+': ';
        next();
        item=next();
      }
      const text=read(item,depth+1);
      if (compare) entries.push(prefix+text);
      if (next()===end) break;
      item=next();
    }
    if (!compare) return '';
    if (object) entries.sort();
    return token+pad+entries.join(','+pad)+pad.slice(0,-2)+end;
  }
  const formatted=read(next(),0);
  return compare ? formatted : value;
}

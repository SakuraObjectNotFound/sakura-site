import { diffLines } from 'diff';
import { parseJSON, tr, UserError } from './input';

function normalized(text:string, side:string) {
  const value = parseJSON(text,side);
  try {
    return JSON.stringify(value, (_key,v) => {
      if (!v || typeof v!=='object' || Array.isArray(v)) return v;
      return Object.fromEntries(Object.keys(v).sort().map(key=>[key,v[key]]));
    },2);
  } catch {
    throw new UserError(side+tr('JSON 嵌套过深。','JSON is too deeply nested.'));
  }
}

export function compare(original:string,revised:string,json:boolean,trim:boolean) {
  if (json) {
    original = normalized(original,tr('原始版本 · ','Original · '));
    revised = normalized(revised,tr('新版本 · ','Revised · '));
  }
  if ([original,revised].some(text=>text.length>1_500_000 || text.split('\n',5001).length>5000))
    throw new UserError(tr('每份最多 5000 行，JSON 按整理后的行数计算。','Each version can have at most 5,000 lines after formatting.'));
  const diff = diffLines(original,revised,{ignoreWhitespace:trim,ignoreNewlineAtEof:true,timeout:500,maxEditLength:3000});
  if (!diff) throw new UserError(tr('差异太多，请缩小比较范围后重试。','Too many differences. Compare smaller sections.'));
  let added = 0, removed = 0, left = 0, right = 0;
  const lines = document.createDocumentFragment();
  const report:string[] = [];
  for (const change of diff) {
    const prefix = change.added?'+':change.removed?'-':' ';
    for (const line of change.value.replace(/\n$/,'').split('\n')) {
      if (change.added) added++;
      if (change.removed) removed++;
      const oldNo = change.added?'':String(++left);
      const newNo = change.removed?'':String(++right);
      const row = document.createElement('span');
      row.className = change.added?'wb-new':change.removed?'wb-old':'wb-same';
      const value = oldNo.padStart(4)+' '+newNo.padStart(4)+' '+prefix+' '+line;
      report.push(value);
      row.textContent = value+'\n';
      lines.append(row);
    }
  }
  return {lines, text:report.join('\n'), added, removed};
}

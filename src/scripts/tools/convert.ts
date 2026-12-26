import Papa from 'papaparse';
import { parseJSON, tr, UserError } from './input';

type Cell = string | number | boolean | null;
const maxRows = 5000;
const maxColumns = 100;
const tooBig = () => new UserError(tr('最多 5000 行数据、100 列。','Use up to 5,000 records and 100 columns.'));

export function convert(value:string, direction:string, delimiter:string) {
  if (direction === 'csv') {
    // Parse arrays first to prevent automatic header renaming and preserve leading zeroes.
    const raw = value.replace(/^\uFEFF/,'').replace(/(?:\r\n|\n|\r)$/, '');
    const parsed = Papa.parse<string[]>(raw,{delimiter, preview:maxRows+2});
    const [headers,...rows] = parsed.data;
    if (parsed.errors.length) throw new UserError(tr('CSV 引号或字段格式有误，请检查成对的双引号。','Invalid CSV. Check for unpaired double quotes.'));
    if (!headers?.length || headers.some(key=>!key.trim()) || new Set(headers).size !== headers.length)
      throw new UserError(tr('首行必须是非空、不重复的列名。','Headers in the first row must be nonempty and unique.'));
    if (!rows.length) throw new UserError(tr('请在列名下至少填一行数据。','Add at least one record below the header.'));
    if (headers.length > maxColumns || rows.length > maxRows) throw tooBig();
    const invalid = rows.findIndex(row=>row.length !== headers.length);
    if (invalid>=0) throw new UserError(tr('第 '+(invalid+1)+' 条数据的列数与表头不一致。','Record '+(invalid+1)+' has a different column count from the header.'));
    // Very long headers can expand dramatically when repeated for each JSON row.
    if (rows.length * (JSON.stringify(headers).length + 8*headers.length) > 5_000_000)
      throw new UserError(tr('结果过大，请缩短列名或减少数据行。','Shorten headers or reduce the number of records.'));
    const output = rows.map(row=>Object.fromEntries(headers.map((key,i)=>[key,row[i]])));
    return {text:JSON.stringify(output,null,2),rows:rows.length,columns:headers.length,escaped:0};
  }
  const rows = parseJSON(value);
  if (!Array.isArray(rows) || !rows.length) throw new UserError(tr('请提供非空的 JSON 对象数组。','Provide a nonempty array of JSON objects.'));
  if (rows.length>maxRows) throw tooBig();
  const keys = new Set<string>();
  rows.forEach((row,i)=>{
    if (!row || Array.isArray(row) || typeof row!=='object' ||
      Object.entries(row).some(([key,v])=>!key.trim() || (v!==null && typeof v==='object')))
      throw new UserError(tr('第 '+(i+1)+' 项需要是扁平对象，键名不能为空。','Item '+(i+1)+' must be a flat object with nonempty keys.'));
    for (const key of Object.keys(row)) keys.add(key);
    if (keys.size>maxColumns) throw tooBig();
  });
  if (!keys.size) throw new UserError(tr('没有可用的列。','No columns found.'));
  // Guard headers as well as values against spreadsheet formula interpretation.
  let escaped = 0;
  function protect(v:Cell) {
    if (typeof v==='string' && /^(?:[\t\r\n]|\s*[=+\-@＝＋－＠])/.test(v)) {
      escaped++;
      return "'"+v;
    }
    return v;
  }
  const fields = [...keys];
  const data = rows.map(row=>fields.map(k=>protect(Object.hasOwn(row,k)?row[k]:null)));
  const text = Papa.unparse([fields.map(protect),...data], {delimiter,newline:'\r\n'});
  return {text,rows:rows.length,columns:keys.size,escaped};
}

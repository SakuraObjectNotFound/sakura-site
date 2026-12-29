import {checkedJSON} from '../../toolkit/json-values.mjs';
const zh = document.documentElement.lang.startsWith('zh');
export const tr = (cn:string,en:string)=>zh?cn:en;
export class UserError extends Error {}
export const byteCount = (v:string)=>new TextEncoder().encode(v).length;
export function parseJSON(value:string,label='',compare=false) {
  try { return checkedJSON(value,tr,compare); }
  catch(error) {
    const reason=error instanceof Error && !(error instanceof SyntaxError) ? error.message :
      tr('JSON 无效。请检查引号、逗号和括号。','Invalid JSON. Check quotes, commas and brackets.');
    throw new UserError(label+reason);
  }
}

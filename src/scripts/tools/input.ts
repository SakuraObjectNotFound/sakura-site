const zh = document.documentElement.lang.startsWith('zh');
export const tr = (cn:string,en:string)=>zh?cn:en;
export class UserError extends Error {}
export const byteCount = (v:string)=>new TextEncoder().encode(v).length;
export function parseJSON(value:string, label='') {
  try {
    return JSON.parse(value, (_key,v) => {
      if (typeof v==='number' && (!Number.isFinite(v) || (Number.isInteger(v) && !Number.isSafeInteger(v)))) {
        throw new UserError(label+tr('数字超出安全范围，请把长编号改成字符串。','Number out of range. Quote long IDs as strings.'));
      }
      return v;
    });
  } catch (error) {
    if (error instanceof UserError) throw error;
    throw new UserError(label+tr('JSON 无效或嵌套过深，请检查引号、逗号和括号。','Invalid or deeply nested JSON. Check quotes, commas and brackets.'));
  }
}

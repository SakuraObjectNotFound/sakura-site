/** A decimal answer only, no evaluation or unit guessing. */
export function decimal(raw) {
  const s=raw.normalize('NFKC').trim().replace('−','-');
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s))return null;
  const n=Number(s);
  return Number.isFinite(n)?n:null;
}

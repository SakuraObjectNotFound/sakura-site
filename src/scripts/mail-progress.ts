// 只记录两次判断的结果，阅读勾选独立保存。
export const mailKeys = ['sakura:mail-lab:v1:0','sakura:mail-lab:v1:1'] as const;

export function mailProgress(read:(key:string)=>string|null|undefined,zh:boolean) {
  const answers = mailKeys.map(read);
  const count = answers.filter(v=>v==='correct').length;
  const retry = answers.indexOf('retry');
  const index = retry>=0 ? retry : answers.findIndex(v=>v!=='correct');
  const status = count===2 ? (zh?'实验完成':'Lab complete') :
    retry>=0 ? (zh?'实验未完成 · 上次答错':'Lab incomplete · Try again') :
    (zh?'实验未完成':'Lab incomplete');
  return {index,count,retry:retry>=0,label:status+' · '+count+'/2'};
}

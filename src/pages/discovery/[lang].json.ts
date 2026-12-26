import { problems } from '../../lab/problems';
import { exercises } from '../../lab/exercises';
import { arcade } from '../../data/arcade.mjs';
import { series } from '../../data/series.mjs';
import { workbenches } from '../../data/tool-workbenches';

export function getStaticPaths(){
  return ['zh','en'].map(lang=>({params:{lang}}));
}
export function GET({params}:{params:{lang:string}}){
  const zh=params.lang==='zh';
  const t=(a:string,b:string)=>zh?a:b;
  const tools=[
    ['json/','JSON 工作台','JSON workspace','format validate 校验 格式化'],
    ['cron/','Cron 计划预览','Cron schedule','time 定时任务'],
    ['jwt/','JWT 载荷查看','JWT inspector','token'],
    ['lab/#encoding','编码与 SHA-256','Encoding & SHA-256','base64 url'],
    ['lab/#timestamp','时间戳转换','Timestamp converter','unix ISO'],
    ['lab/#text','文本处理','Text tools','去重 deduplicate'],
    ['lab/#generator','UUID 与密码生成','UUID and password generator','random'],
    ['lab/#regex','正则表达式测试','Regex tester','regexp'],
    ['lab/#image','图片缩放与压缩','Image resizing','webp jpg png'],
    ...workbenches.map(tool=>[tool.id+'/',...tool.title,tool.keywords]),
  ];
  const {games,classics}=arcade(zh);
  return Response.json([
    ...tools.map(([id,a,b,keys])=>[t(a,b),'tool/'+id,'tools',keys]),
    ...problems(zh).map(p=>[p.title,'ai/lab/code/#'+p.id+'/py','problems',[p.category,p.id,p.name.join(' '),p.difficulty].join(' ')]),
    ...exercises(zh,false).map(q=>[q.title,'ai/lab/code/#'+q.id+'/js','problems',[t('AI 练习 专项','AI exercise'),q.id,q.stage,q.goal].join(' ')]),
    ...[...classics,...games].map(g=>[g.title,'play/'+g.id+'/','games',g.description+' '+g.id]),
    ...Object.entries(series).map(([id,labels])=>[labels[zh?0:1],'labs/'+id+'/','samples',id]),
    [t('Codex 重置追踪','Codex reset tracker'),'ai/codex-reset/','tools','quota 额度'],
  ]);
}

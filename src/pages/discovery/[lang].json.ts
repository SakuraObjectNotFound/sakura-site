import { problems, problemKeywords } from '../../lab/problems';
import { exercises } from '../../lab/exercises';
import { arcade } from '../../data/arcade.mjs';
import { series } from '../../data/series.mjs';
import { catalog } from '../../toolkit/catalog';

export function getStaticPaths(){
  return ['zh','en'].map(lang=>({params:{lang}}));
}
export async function GET({params}:{params:{lang:string}}){
  const zh=params.lang==='zh';
  const t=(a:string,b:string)=>zh?a:b;
  const tools=await catalog(zh);
  const {games,classics}=arcade(zh);
  return Response.json([
    ...tools.map(tool=>[tool.title,'tool/'+tool.href,'tools',tool.keywords,tool.description]),
    ...problems(zh).map(p=>[p.title,'ai/lab/code/#'+p.id+'/py','problems',[...new Set([...problemKeywords(p),p.id,...p.name,p.difficulty])].join(' ')]),
    ...exercises(zh,false).map(q=>[q.title,'ai/lab/code/#'+q.id+'/js','problems',[t('AI 练习 专项','AI exercise'),q.id,q.stage,q.goal].join(' ')]),
    ...[...classics,...games].map(g=>[g.title,'play/'+g.id+'/','games',g.description+' '+g.id]),
    ...Object.entries(series).map(([id,labels])=>[labels[zh?0:1],'labs/'+id+'/','samples',id]),
    [t('Codex 重置追踪','Codex reset tracker'),'ai/codex-reset/','tools','quota 额度'],
  ]);
}

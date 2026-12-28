import { paths } from './paths';
import { exercises } from '../lab/exercises';

// 在构建时提取标题和链接，不把题库及解答打包到首页。
export function learningMenu(zh:boolean) {
  const menu = paths(zh).map(({id,name,steps})=>({
    id,name,steps:steps.map(({id,title,href})=>({id,title,href}))
  }));
  const steps = exercises(zh,false).filter(item=>item.target).map(({id,title})=>({
    id, title:title.replace(/^\d+\s+/,''), href:'ai/lab/code/#'+id
  }));
  menu.splice(menu.findIndex(item=>item.id==='science'),0,{
    id:'practice', name:zh?'AI 专项练习':'AI practice', steps
  });
  return menu;
}

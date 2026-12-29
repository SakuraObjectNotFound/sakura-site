// A translated label is valid only when both catalogues contain the same posts.
const translated: Record<string,string> = {
  '科普':'Explainers', '技术长文':'Deep dives', '光伏':'Solar power',
  '性能':'Performance', '储能云平台':'Energy cloud', '时间戳':'Timestamps', '入门':'Basics',
  '综合练习':'Workshop', '电力交易':'Power markets', '荷电状态':'State of charge',
  '月账单':'Monthly bills', '设备选型':'Battery sizing', '充放电计划':'Battery dispatch',
  '削峰':'Peak shaving', '数据采集':'Data collection', '监控':'Monitoring',
  '分时电价':'Time-of-use rates', '最大需量':'Maximum demand', '需量费':'Demand charges',
  '运营成本':'Operating costs', '储能设备':'Energy storage', '电表':'Meters', '功率':'Power',
};
type Entry = {slug:string;tags:string[]};
function group(entries:Entry[]) {
  const result=new Map<string,string[]>();
  for(const {slug,tags} of entries) for(const tag of tags) {
    if(!result.has(tag)) result.set(tag,[]);
    result.get(tag)!.push(slug);
  }
  for(const list of result.values()) list.sort();
  return result;
}

export function topicIndex(chinese:Entry[], english:Entry[]) {
  const zh=group(chinese);
  const en=group(english);
  if(zh.has('技术长文')) en.set('Deep dives',[...new Set([...(en.get('Deep dives')??[]),...zh.get('技术长文')!])].sort());
  const pairs=new Map<string,string>();
  for(const [name,slugs] of zh) {
    const label=translated[name]??name;
    if(en.get(label)?.join('|')===slugs.join('|')) pairs.set(name,label);
  }
  const known=new Set(pairs.values());
  return {
    zh:new Map([...zh].map(([tag,slugs])=>[tag,{id:pairs.get(tag)??'zh:'+tag,slugs}])),
    en:new Map([...en].map(([tag,slugs])=>[tag,{id:known.has(tag)?tag:'en:'+tag,slugs}])),
  };
}

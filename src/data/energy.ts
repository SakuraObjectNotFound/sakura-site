export const tracks = [
 {key:'storage',zh:'储能设备',en:'Storage systems',cn:'先认铭牌和电表，分清功率、电量与可用时长。',detail:'Read a nameplate and a meter. Tell power, energy and duration apart.'},
 {key:'cloud',zh:'储能云平台',en:'Energy storage cloud',cn:'跟着一条 MQTT 消息，看数据怎样到达报表。',detail:'Follow an MQTT message from a sensor to a report.'},
 {key:'market',zh:'电力交易',en:'Power markets',cn:'拿一张模拟账单，追到合同、计量和当地规则。',detail:'Trace a sample bill back to a contract, a meter and local rules.'},
] as const;
export const courses=[...tracks,{
 key:'station',zh:'工商业储能电站',en:'Commercial storage',
 cn:'把工厂负荷、采样日志和总表账单放在一起。',detail:'Bring factory loads, sensor logs and meter bills together.'
},{
 key:'solar',zh:'光伏与储能月结',en:'Monthly solar & storage',
 cn:'一张缺了读数的月表，追到停机当天和月底账单。',detail:'Follow missing intervals and a shutdown through to the monthly bill.'
}] as const;
export const courseLength=(key:string)=>key==='solar'?3:key==='station'?6:17;
export const projectPath=(key:string)=>key==='solar'?'energy/solar/':key==='station'?'energy/station/':'energy/projects/#'+key;
export function energyPart(slug:string) {
  const m=/^energy-(solar)-(0[1-3])-/.exec(slug)??/^energy-(station)-(0[1-6])-/.exec(slug)??/^energy-(storage|cloud|market)-(basics|0[1-9]|1[0-7]|workshop)-/.exec(slug);
  return m?{key:m[1],number:m[2]==='basics'?0:m[2]==='workshop'?18:Number(m[2]),id:m[1]+'-'+m[2]}:undefined;
}

export function stepName(n:number,zh:boolean) {
  return n===0?(zh?'入门':'Intro'):n===18?(zh?'实训':'Project'):String(n).padStart(2,'0');
}
export function inCourseOrder(a:{slug:string},b:{slug:string}){
  return energyPart(a.slug)!.number-energyPart(b.slug)!.number;
}

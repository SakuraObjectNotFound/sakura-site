// Grid import = original load + AC charging. Positive storage flow adds DC energy.
// Keep the full requested schedule, even after a violation, so corrections are visible.
export function dispatch({capacity,limit,start,min,max,charge,discharge,ceiling},rows){
 let dc=capacity*start/100,fill=0,sent=0;
 const details=rows.map(([minutes,load,power])=>{
   const energy=minutes/60*power;
   const grid=load+power;
   fill+=Math.max(0,energy);
   sent+=Math.max(0,-energy);
   dc+=energy>=0?energy*charge/100:energy*100/discharge;
   const soc=dc*100/capacity;
   const flags=[];
   if(Math.abs(power)>limit)flags.push('power');
   if(grid>ceiling+1e-8)flags.push('grid');
   if(grid< -1e-8)flags.push('export');
   if(soc<min-1e-8||soc>max+1e-8)flags.push('soc');
   return {grid,dc,soc,flags};
 });
 return {fill,sent,details,delta:dc-capacity*start/100};
}
export function month(days,before,after,peakA,peakB,other,rate,delivered,variable,fixed){
 const old=Math.max(peakA,other)*rate;
 const revised=Math.max(peakB,other)*rate;
 const energy=days*(before-after),cost=days*delivered*variable;
 return {old,revised,energy,cost,net:energy+old-revised-cost-fixed};
}
export function stationCalculation(id,{t,field,rows,result,fail}){
 const f=n=>String(Number(n.toFixed(6)));
 const money=n=>f(n)+t(' 元',' yuan');
 const kw=n=>f(n)+' kW',kwh=n=>f(n)+' kWh';
 const pair=(a,b)=>f(a)+' → '+f(b);
 if(id==='dispatch'){
   const capacity=field(0,'positive'),limit=field(1,'positive'),start=field(2),min=field(3),max=field(4);
   const charge=field(5,'positive'),discharge=field(6,'positive'),ceiling=field(7);
   if(min>=max||start<min||start>max||max>100)fail(t('最低须小于最高，起点须在 SOC 区间内，最高 100%。','Use an increasing SOC range up to 100% with the start inside it.'));
   if(charge>100||discharge>100)fail(t('效率不能超过 100%。','Efficiency cannot exceed 100%.'));
   const s=dispatch({capacity,limit,start,min,max,charge,discharge,ceiling},rows(8,['positive','nonnegative','signed']));
   const warnings={power:t('超过交流上限','AC overload'),grid:t('总表超标','Grid above ceiling'),export:t('反送','Export'),soc:t('SOC 越界','SOC out of range')};
   const count=s.details.filter(x=>x.flags.length).length;
   return result((count?t('越界时段 ','Violations ')+count:t('各段在限内','Within limits'))+' · '+t('末段 SOC ','Final SOC ')+f(s.details.at(-1).soc)+'%',
    t('交流充入 ','AC charge ')+kwh(s.fill)+t(' · 交流放出 ',' · AC discharge ')+kwh(s.sent),
    t('直流净变化 ','Net DC change ')+kwh(s.delta)+(Number(f(s.delta))!==0?t(' · 尚未回到起点',' · Ending SOC differs from the start'):''),
    t('总表功率 · 段末直流余量 · SOC','Grid · stored DC at end · SOC'),
    ...s.details.map(({grid,dc,soc,flags},i)=>(flags.length?'◆ ':'')+'#'+(i+1)+' · '+[kw(grid),kwh(dc),f(soc)+'%',...flags.map(x=>warnings[x])].join(' · ')));
 }
 if(id==='tou-meter'){
   const minutes=field(0,'positive');
   if(minutes>1440)fail(t('每窗最多 1440 分钟。','Use at most 1,440 minutes per window.'));
   const fees=[0,0],peaks=[0,0],usage=[0,0];
   const details=rows(1,['nonnegative','nonnegative','nonnegative','nonnegative','signed']).map(([a,b,c,d,p],i)=>{
     if(a>b||c>d)fail(t('第 '+(i+1)+' 行止数小于起数，请查换表或回绕。','End below start in row '+(i+1)+'. Check replacement or rollover.'));
     const q=[Number(f(b-a)),Number(f(d-c))];
     const power=q.map(v=>60*v/minutes);
     q.forEach((v,j)=>{usage[j]+=v;fees[j]+=v*p;peaks[j]=Math.max(peaks[j],power[j])});
     return (q[0]!==q[1]?'◆ ':'')+'#'+(i+1)+' · '+pair(...q)+' kWh · '+pair(...power)+' kW · '+pair(q[0]*p,q[1]*p)+t(' 元',' yuan');
   });
   return result(t('电能费 ','Energy charges ')+pair(...fees)+t(' 元',' yuan'),
    t('窗口峰值 ','Window peak ')+pair(...peaks)+' kW',t('累计购电 ','Total imports ')+pair(...usage)+' kWh',
    t('原版 → 更正 · 电量、平均功率、金额','Original → revised · usage, average power, charge'),...details);
 }
 const days=field(0,'count'),a=field(1,'signed'),b=field(2,'signed'),oldPeak=field(3),newPeak=field(4);
 if(days<1||days>31)fail(t('请输入 1–31 个运行日。','Enter 1–31 operating days.'));
 const rate=field(7),delivered=field(8),cost=field(9),fixed=field(10);
 const scenario=other=>month(days,a,b,oldPeak,newPeak,other,rate,delivered,cost,fixed);
 const other=field(5),alternate=field(6),base=scenario(other),second=scenario(alternate);
 const comparison=(v,m)=>kw(v)+t(' · 月需量费 ',' · Demand ')+pair(m.old,m.revised)+t(' 元 · 差额 ',' yuan · Saved ')+money(m.old-m.revised);
 return result(t('月净节省 ','Monthly savings ')+money(base.net),
   t('日电能费差 ','Daily energy saving ')+money(a-b)+' × '+days+' = '+money(base.energy),
   t('月变动成本 ','Variable cost ')+money(base.cost)+t(' · 月固定成本 ',' · Fixed cost ')+money(fixed),
   comparison(other,base),t('更换其余峰值，其他不变','Change only the other peak'),comparison(alternate,second),
   t('改后月净节省 ','Revised monthly savings ')+money(second.net));
}

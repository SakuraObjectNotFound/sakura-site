import {stationCalculation} from './station-math.js';
import {projectCalculation} from './energy-project-math.js';
import {decimal} from './energy-answer.js';

const fmt=n=>n!==0&&Math.abs(n)<0.0000005?n.toExponential(3):Number(n.toFixed(6)).toString();
const sum=values=>values.reduce((a,b)=>a+b,0);
const difference=(a,b)=>Number((a-b).toFixed(6));

export function topicMatches(filter,topic){
  const parts=filter.split('/');
  const levels=topic.split('/');
  if(topic.startsWith('$')&&['+','#'].includes(parts[0]))return false;
  for(const [i,part] of parts.entries()){
    if(part==='#')return true;
    if(i>=levels.length||(part!=='+'&&part!==levels[i]))return false;
  }
  return parts.length===levels.length;
}

export function calculate(id,input,zh=false){
 const t=(a,b)=>zh?a:b;
 const fail=message=>{throw new Error(message)};
 const num=(raw,mode='nonnegative',prefix='')=>{
   const n=decimal(raw??'');
   if(n===null||Math.abs(n)>1e9||/[.]\d{7}/.test(raw?.normalize('NFKC')??''))fail(prefix+t('请输入不超过十亿、最多六位小数的数字。','Enter a number up to one billion with at most six decimal places.'));
   if((mode!=='signed'&&n<0)||(mode==='positive'&&n===0))fail(prefix+(mode==='positive'?t('该值必须大于零。','Value must be positive.'):t('该值不能为负。','Value cannot be negative.')));
   if(mode==='count'&&!Number.isInteger(n))fail(prefix+t('笔数须为整数。','Use whole counts.'));
   return n;
 };
 const field=(i,mode)=>num(input[i],mode,t('第 '+(i+1)+' 项 · ','Field '+(i+1)+' · '));
 const lines=(i,fn)=>{
   const list=input[i].split(/\r?\n/).map((s,j)=>[s,j+1]).filter(([s])=>id==='topics'?s.length:s.trim());
   if(!list.length||list.length>200)fail(t('请输入 1 至 200 行。','Enter 1 to 200 rows.'));
   return list.map(([s,n])=>fn(s,n,t('第 '+n+' 行 · ','Row '+n+' · ')));
 };
 const rows=(i,modes)=>lines(i,(line,n,prefix)=>{
   const clean=id==='samples'?line.trim().replace(/[，,]\s*$/,''):line.trim();
   const tokens=clean.split(/[,，\t]/).map(s=>s.trim());
   if(id==='samples'&&tokens.length===2&&decimal(tokens[1])===0)tokens.push('0');
   else if(id==='samples'&&tokens.length===3&&decimal(tokens[1])===0)fail(prefix+t('空窗口请把均温留空。','Leave the mean blank for empty windows.'));
   if(tokens.length!==modes.length)fail(prefix+t('请用逗号分隔 '+modes.length+' 列。','Use '+modes.length+' comma-separated columns.'));
   return modes.map((mode,j)=>num(tokens[j],mode,prefix+t('第 '+(j+1)+' 列 · ','column '+(j+1)+' · ')));
 });
 const result=(heading,...lines)=>({heading,lines});
 const money=n=>fmt(n)+t(' 元',' yuan');
 switch(id){
  case 'runtime':{
   const acOnly=input[7]==='ac';
   const capacity=field(0,acOnly?'nonnegative':'positive');
   const [now,reserve,eff]=acOnly?[100,0,100]:[field(1),field(2),field(3,'positive')];
   const cap=field(4,'positive'),power=field(5,'positive'),aux=field(6);
   if(now>100||eff>100||reserve>now)fail(t('百分数不能超过 100，保留量不能高于起始量。','Percentages cannot exceed 100. Reserve must not exceed initial charge.'));
   const available=acOnly?capacity:capacity*(now-reserve)/100*eff/100;
   const load=Number((power+aux).toFixed(6));
   const info=fmt(available)+' kWh ÷ '+fmt(load)+' kW';
   if(load-cap>1e-9)return result(t('无法全额供电','Full load unavailable'),fmt(load)+' kW > '+cap+' kW',t('功率缺口 ','Power shortfall ')+fmt(load-cap)+' kW');
   return result(fmt(available/load)+' h',info,t('交付给外部 ','Delivered externally ')+fmt(available*power/load)+' kWh',t('站内用电 ','Station consumption ')+fmt(available*aux/load)+' kWh');
  }
  case 'integrate':{
   const table=rows(0,['positive','signed']);
   const net=sum(table.map(([m,p])=>p*m/60));
   const min=sum(table.map(x=>x[0]));
   return result(fmt(net)+' kWh',fmt(min)+' min · '+t('加权均值 ','Weighted mean ')+fmt(net*60/min)+' kW',...table.map(([m,p],i)=>'#'+(i+1)+' · '+p+' × '+m+' / 60 = '+fmt(m*p/60)+' kWh'));
  }
  case 'cycle':{
   const a=field(0,'positive'),b=field(1),basis=field(2,'positive');
   return result(fmt(100*b/a)+'%',b+' ÷ '+a+' × 100%',t('双向吞吐量 ','Throughput ')+fmt(a+b)+' kWh',t('等效循环 ','Cycles ')+fmt(a+b)+' ÷ (2 × '+basis+') = '+fmt((a+b)/(2*basis)),...(b>a?[t('放出大于充入，请核实起止余量、时间范围和计量点。','Output exceeds input. Check stored energy, dates and meter boundaries.')]:[]));
  }
  case 'topics':{
   const filter=input[0],parts=filter.split('/');
   const invalid=s=>!s||s.includes('\0')||new TextEncoder().encode(s).length>65535;
   if(invalid(filter)||filter.startsWith('$share/')||parts.some((s,i)=>s.includes('+')&&s!=='+'||s.includes('#')&&(s!=='#'||i!==parts.length-1)))
     fail(t('请填写普通过滤器。+ 须独占一层，# 只能独占最后一层。','Use an ordinary filter. + fills one level and # must fill the last level.'));
   let count=0;
   const detail=lines(1,(topic,n,prefix)=>{
     if(invalid(topic)||/[+#]/.test(topic))fail(prefix+t('主题名不能包含通配符或空字符。','Topic names cannot contain wildcards or NUL.'));
     const hit=topicMatches(filter,topic);
     if(hit)count++;
     return (hit?t('匹配','Match'):t('跳过','Skip'))+' · '+n+' · '+topic.split('/').map(s=>s||'∅').join(' / ');
   });
   return result(count+' / '+detail.length+t(' 行匹配',' rows match'),t('∅ 表示空层，仍占一层。','∅ is an empty level. It still counts.'),...detail);
  }
  case 'backlog':{
   const pending=field(0,'count')+field(1,'count'),incoming=field(2),acks=field(3),rate=difference(acks,incoming);
   const detail=[t('当前未完 ','Outstanding ')+pending,t('净减少速率 ','Net drain ')+fmt(rate)+'/s'];
   if(!pending)return result(t('目前没有积压','No pending work'),...detail,...(rate<0?[t('到达快于处理，即将积压。','Incoming work will accumulate.')]:[]));
   if(rate<=0)return result(t('按当前速率追不平','Queue will not clear'),...detail);
   return result(fmt(pending/rate)+' s',...detail,pending+' ÷ ('+acks+' − '+incoming+')',t('约 ','About ')+fmt(pending/rate/60)+' min');
  }
  case 'samples':{
   const table=rows(0,['count','count','signed']);
   let expected=0,got=0,total=0;
   for(const [i,[n,m,v]] of table.entries()){
     if(!n||m>n||(!m&&v))fail(t('请核对计划数、重复样本与空窗口。第 ','Check expected counts, duplicates and empty windows in row ')+(i+1));
     expected+=n;got+=m;total+=v*m;
   }
   return result(got?fmt(total/got)+' °C':t('没有有效样本','No samples'),t('可用 / 计划 ','Usable / expected ')+got+' / '+expected,t('可用样本缺口 ','Usable sample gap ')+(expected-got),t('仅有计数无法区分待核、迟到和未收到。','Counts alone cannot distinguish conflicts, delays or absent records.'),...(got?[t('加权合计 ÷ 笔数 ','Weighted sum ÷ count ')+fmt(total)+' ÷ '+got]:[]));
  }
  case 'tariff':
  case 'deviation':{
   const dev=id==='deviation';
   const table=rows(0,dev?['nonnegative','nonnegative','signed']:['nonnegative','signed']);
   const energy=table.map(([a,b])=>dev?difference(b,a):a/1000);
   const prices=table.map(row=>row.at(-1));
   const amounts=energy.map((e,i)=>e*prices[i]);
   return result(money(sum(amounts)),(dev?t('净偏差 ','Net deviation '):t('总电量 ','Total energy '))+fmt(sum(energy))+' MWh',...amounts.map((v,i)=>'#'+(i+1)+' · '+fmt(energy[i])+' MWh × '+prices[i]+' = '+money(v)));
  }
  case 'demand':{
   const min=field(0,'positive'),price=field(1);
   const table=rows(2,['nonnegative','nonnegative']);
   const [a,b]=[0,1].map(i=>Math.max(...table.map(r=>r[i]))*60/min);
   return result(t('节省 ','Savings ')+money((a-b)*price),t('前后峰值 ','Peaks ')+fmt(a)+' → '+fmt(b)+' kW',money(price*a)+' → '+money(price*b),t('节省为负表示费用上升。','Negative savings mean a higher charge.'));
  }
  case 'dispatch':case 'tou-meter':case 'monthly':return stationCalculation(id,{t,field,rows,result,fail});
  default:return projectCalculation(id,input,{t,num,field,lines,rows,result,fail});
 }
}

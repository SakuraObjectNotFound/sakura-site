// Only simulated measurements. Resolve conflicting events before filtering by time.
export function analyzeEvents(rows,start,end){
  const groups=new Map();
  let repeats=0;
  for(const [time,id,value] of rows){
    if(!groups.has(id))groups.set(id,new Map());
    const versions=groups.get(id);
    const key=time+','+value;
    if(versions.has(key))repeats++;
    versions.set(key,{time,id,value});
  }
  const accepted=[],conflicts=[],outside=[];
  for(const [id,variants] of groups){
    if(variants.size>1){conflicts.push(id);continue}
    const event=variants.values().next().value;
    if(event.time>=start&&event.time<end)accepted.push(event);
    else outside.push(id);
  }
  accepted.sort((a,b)=>a.time-b.time||a.id-b.id);
  const total=accepted.reduce((sum,v)=>sum+v.value,0);
  return {repeats,conflicts,accepted,outside,total,mean:accepted.length?total/accepted.length:null};
}

export function readingBill(initial,rate,table){
  const previous=[initial,initial];
  const fees=[0,0];
  const rows=table.map(([base,price,...ends],i)=>{
    const bill=ends.map((end,j)=>{
      if(end<previous[j])throw new RangeError(String(i+1));
      const usage=Number((end-previous[j]).toFixed(6));
      previous[j]=end;
      const adjustment=(usage-base)*price/1000;
      const cost=base*rate+adjustment;
      fees[j]+=cost;
      return {usage,cost,adjustment};
    });
    return {base:base*rate,before:bill[0],after:bill[1]};
  });
  return {rows,fees,totals:previous.map(end=>end-initial)};
}

export function projectCalculation(id,input,api){
 const {t,num,field,lines,rows,result,fail}=api;
 const f=n=>String(Number(n.toFixed(6)));
 const money=n=>f(n)+t(' 元',' yuan');
 const kwh=n=>f(n)+' kWh';
 const pair=(a,b)=>f(a)+' → '+f(b);
 const error=(i,reason)=>fail(t('第 '+i+' 行 · ','Row '+i+' · ')+reason);
 if(id==='meters'){
   let total=0;
   const detail=rows(0,['nonnegative','nonnegative','positive']).map(([a,b,m],i)=>{
     if(a>b)error(i+1,t('止数小于起数。换表要分两行，回绕须另核。','End is below start. Split replacements and check for rollover.'));
     const value=Number((b-a).toFixed(6))*m;
     total+=value;
     return '#'+(i+1)+' · ('+b+' − '+a+') × '+m+' = '+kwh(value);
   });
   return result(kwh(total),...detail);
 }
 if(id==='delivery'){
   const initial=field(0),cap=field(1,'positive'),station=field(2);
   let planned=0,ac=0,aux=0,short=0,excess=0,peak=0;
   const detail=rows(3,['positive','nonnegative','nonnegative']).map(([duration,demand,power],i)=>{
     if(power>cap||power<station)error(i+1,t('实测交流功率应在站用功率与交流上限之间。','AC reading must lie between station load and AC limit.'));
     const h=duration/60;
     const net=Number((power-station).toFixed(6));
     planned+=demand*h;
     ac+=power*h;
     aux+=station*h;
     peak=Math.max(peak,power);
     if(ac-initial>1e-7)error(i+1,t('累计送出超过起始可交付量，请检查重发或补电。','Output exceeds starting energy. Check for retries or recharging.'));
     const difference=Number((demand-net).toFixed(6))*h;
     short+=Math.max(difference,0);
     excess+=Math.max(-difference,0);
     return '#'+(i+1)+' · '+pair(demand*h,net*h)+' kWh · '+(difference===0?t('相符','Even'):
       (difference>0?t('少供 ','Short '):t('多供 ','Over '))+kwh(Math.abs(difference)));
   });
   return result(t('实收 ','Delivered ')+kwh(ac-aux),
     t('计划 ','Scheduled ')+kwh(planned)+t(' · 少供 ',' · Short ')+kwh(short)+t(' · 多供 ',' · Over ')+kwh(excess),
     t('交流送出 ','AC output ')+kwh(ac)+t(' · 站用 ',' · Station ')+kwh(aux),
     t('期末余量 ','Remaining ')+kwh(initial-ac)+t(' · 交流峰值 ',' · AC peak ')+f(peak)+' kW',
     t('各段计划 → 实收','Scheduled → delivered by interval'),...detail);
 }
 if(id==='events'){
   const parse=(raw,stop=false,prefix='')=>{
     const s=raw.normalize('NFKC').trim();
     if(stop&&/^24:00(:00)?$/.test(s))return 86400;
     if(!/^(?:[01]?\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(s))
       fail(prefix+t('请用同日时刻，如 08:03 或 08:03:20。','Use a time such as 08:03 or 08:03:20 on the same day.'));
     const [h,m,sec=0]=s.split(':').map(Number);
     return h*3600+m*60+sec;
   };
   const start=parse(input[0]),end=parse(input[1],true);
   if(start>=end)fail(t('终点要晚于起点。跨日请拆开，午夜可填 24:00。','Stop must follow start. Split at midnight and use 24:00 for the end of day.'));
   const events=lines(2,(s,i,prefix)=>{
     const values=s.split(/[,，\t]/);
     if(values.length!==3)error(i,t('请填采样时刻、序号和测值三列。','Use sample time, sequence and reading.'));
     return [parse(values[0],false,prefix),num(values[1],'count',prefix),num(values[2],'signed',prefix)];
   });
   const {accepted,repeats,conflicts,outside,mean}=analyzeEvents(events,start,end);
   const list=ids=>ids.length?ids.join(', '):'—';
   const expected=(input[3]||'').trim();
   const unit=input[4]??'°C';
   if(!['°C','kW','MW','V','A','%'].includes(unit))fail(t('请选择测值单位。','Select a unit.'));
   const clock=s=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':');
   // Staleness concerns the whole batch, independent of the historical aggregation window.
   const latest=analyzeEvents(events,0,86400).accepted.at(-1);
   const check=[t('最后到达序号 ','Last arrival ')+events.at(-1)[1],
     t('全批最新有效样本 ','Latest usable in batch ')+(latest?'#'+latest.id+' · '+clock(latest.time)+' · '+f(latest.value)+' '+unit:t('无数据','No data'))];
   if(input[5]?.trim()){
     const now=parse(input[5],true),limit=field(6);
     if(events.some(([time])=>time>now))fail(t('有采样晚于查看时刻，请核对时区和日期。','Sample after review time. Check zone and date.'));
     if(latest){
       const age=now-latest.time;
       check.push(t('样本年龄 ','Sample age ')+f(age/60)+t(' 分钟 · ',' min · ')+
        (age>limit*60?t('已过期','Stale'):t('未过期','Fresh')));
     }else check.push(t('没有有效样本，无法判定新鲜度。','No usable sample to assess.'));
   }
   if(unit==='kW'||unit==='MW')check.push(t('这是瞬时功率的算术平均，不能直接当作计费电量。','This is an arithmetic mean of power samples, not metered energy.'));

   if(expected){
     const ids=expected.split(/[,，\t]/).map(s=>num(s,'count'));
     if(ids.length>200||new Set(ids).size!==ids.length)fail(t('请填写最多 200 个不同的计划序号。','List up to 200 distinct expected IDs.'));
     const seen=new Set(events.map(e=>e[1]));
     check.push(t('计划内未见（本批） ','Expected but absent from this batch ')+list(ids.filter(id=>!seen.has(id))),
       t('计划内待核 ','Expected, on hold ')+list(conflicts.filter(id=>ids.includes(id))),
       t('计划内落在窗外 ','Expected, outside window ')+list(outside.filter(id=>ids.includes(id))),
       t('窗内计划外序号 ','Unscheduled in window ')+list(accepted.filter(e=>!ids.includes(e.id)).map(e=>e.id)),
       t('计划清单只用于核对，均值包含窗内所有有效记录。','The list is a cross-check. The mean includes all valid records in the window.'));
   }
   return result(accepted.length+t(' 笔有效',' usable')+' · '+(mean===null?t('无均值','No mean'):f(mean)+' '+unit),
    t('入选序号 ','Included ')+list(accepted.map(x=>x.id)),
    t('重复行 ','Identical retries ')+repeats,t('待核序号（整批） ','Conflicts (whole batch) ')+list(conflicts),
    t('窗外序号 ','Outside ')+list(outside),...check);
 }
 if(id==='correction'){
   const initial=field(0),rate=field(1,'signed');
   const inputs=rows(2,['nonnegative','signed','nonnegative','nonnegative']);
   let bill;
   try{bill=readingBill(initial,rate,inputs)}
   catch(e){
     if(!(e instanceof RangeError))throw e;
     error(e.message,t('某版止数小于上一读数，应填累计值并按时间排列。','A reading decreased. Enter cumulative readings in time order.'));
   }
   const {fees,totals,rows:breakdown}=bill;
   return result(t('更正后 ','Revised ')+money(fees[1]),
    t('原账 ','Original ')+money(fees[0])+t(' · 变化 ',' · Change ')+money(fees[1]-fees[0]),
    t('按首尾差核对总量 ','End minus start ')+pair(...totals)+' kWh',
    t('初版 → 更正 · ◆ 电量有变 · 各段费用 = 基准费 + 偏差费','Before → after · ◆ kWh changed · cost = base + deviation'),
    ...breakdown.map(({base,before:a,after:b},i)=>(a.usage!==b.usage?'◆ ':'')+'#'+(i+1)+' · '+pair(a.usage,b.usage)+' kWh · '+pair(a.cost,b.cost)+t(' 元',' yuan')+'\n'+
      t('基准费 ','Base ')+money(base)+t(' · 偏差费 ',' · Deviation ')+pair(a.adjustment,b.adjustment)+t(' 元',' yuan')));
 }
 fail(t('工具不存在。','Unknown tool.'));
}

// All flows stored in kWh except interval-average kW and prices.
// DC inventory crosses midnight, maintenance, and tariff changes without reset.
export const cabinets=[{name:'A',power:75,capacity:320},{name:'B',power:110,capacity:180},{name:'C',power:100,capacity:240}];
export const terms={min:20,start:20,max:90,charge:90,discharge:90,trigger:1,rate:32,variable:.09,fixed:600};
export const fields=Object.keys(terms).concat('capacity','power');
export function validateContract(c,zh=false) {
 const fail=(a,b)=>{throw new Error(zh?a:b)};
 if(fields.some(k=>!Number.isFinite(c[k])||c[k]<0||c[k]>1e6))fail('参数须为 0 至 1,000,000 之间的数。','Use numbers between 0 and 1,000,000.');
 if(!c.power||!c.capacity)fail('功率和容量须为正数。','Power and capacity must be positive.');
 if(c.min>=c.max||c.min>c.start||c.start>c.max||c.max>100)fail('请检查 SOC 上下限与初始值。','Check the SOC range and starting value.');
 if(c.charge<=0||c.charge>100||c.discharge<=0||c.discharge>100)fail('效率须大于 0 且不超过 100%。','Use efficiencies above 0% and at most 100%.');
}
const sums=['load','pv','input','output','imported','exported','purchase','credit'];
function period(){
 return {load:0,pv:0,input:0,output:0,imported:0,exported:0,purchase:0,credit:0,peak:0,at:'',off:0};
}
function add(total,r){
 for(const k of sums)total[k]+=r[k];
 if(!r.active)total.off+=.25;
 if(!total.at||r.imported*4>total.peak+1e-8){total.peak=r.imported*4;total.at=r.time}
 total.soc=r.soc;
}
function run(rows,c,mode){
 const min=c.capacity*c.min/100,max=c.capacity*c.max/100;
 let store=c.capacity*c.start/100;
 const total=period(),days=[],series=[];
 for(const [index,s] of rows.entries()){
   if(index%96===0)days.push({...period(),date:s.time.slice(0,10)});
   const active=mode==='up'||s.online===1;
   const net=(s.load-s.pv)/4;
   let input=0,output=0;
   if(active&&mode!=='base'){
     if(net<0)input=Math.min(-net,c.power/4,Math.max(0,max-store)*100/c.charge);
     else if(s.buy>=c.trigger)output=Math.min(net,c.power/4,Math.max(0,store-min)*c.discharge/100);
     store=Math.min(max,Math.max(min,store+input*c.charge/100-output*100/c.discharge));
   }
   const grid=net+input-output;
   const imported=Math.max(grid,0),exported=Math.max(-grid,0);
   const row={time:s.time,active,buy:s.buy,sell:s.sell,load:s.load/4,pv:s.pv/4,input,output,dc:store,soc:store*100/c.capacity,
     imported,exported,purchase:imported*s.buy,credit:exported*s.sell};
   series.push(row);
   add(total,row);
   add(days.at(-1),row);
 }
 total.demand=total.peak*c.rate;
 total.bill=total.purchase-total.credit+total.demand;
 total.spend=mode==='base'?0:total.output*c.variable+c.fixed;
 total.change=store-c.capacity*c.start/100;
 return {total,days,series};
}
export function replay(data,c,zh=false){
 if(!data.rows.length||data.blanks.length)throw new Error(zh?'补齐数据再推演。':'Resolve missing readings before replay.');
 validateContract(c,zh);
 const base=run(data.rows,c,'base'),actual=run(data.rows,c,'actual'),up=run(data.rows,c,'up');
 for(const r of [actual,up])r.total.net=base.total.bill-r.total.bill-r.total.spend;
 return {base,actual,up,contract:{...c}};
}
export function reconcile(model,meter,zh=false){
 const {actual,base,contract:c}=model;
 const errors=[];
 let purchase=0,credit=0,imported=0,exported=0,peak=0,at='';
 if(meter.length!==actual.series.length)throw new Error(zh?'表计行数不同。':'Meter length mismatch.');
 for(const [i,m] of meter.entries()){
   const r=actual.series[i];
   if(r.time!==m.time)throw new Error(zh?'表计时段未对齐。':'Meter timestamps misaligned.');
   const deltaIn=m.imported-r.imported,deltaOut=m.exported-r.exported;
   if(Math.abs(deltaIn)>1e-6||Math.abs(deltaOut)>1e-6)errors.push({time:r.time,deltaIn,deltaOut});
   imported+=m.imported;exported+=m.exported;
   purchase+=m.imported*r.buy;credit+=m.exported*r.sell;
   if(!at||m.imported*4>peak){peak=m.imported*4;at=m.time}
 }
 const demand=peak*c.rate,bill=purchase-credit+demand;
 return {imported,exported,purchase,credit,peak,at,demand,bill,errors,
   net:errors.length?null:base.total.bill-bill-actual.total.spend};
}
export function ledgerCSV(model,meter,unit){
 const metadata=['A','B','C','custom'].includes(unit)?[unit,model.contract.power,model.contract.capacity]:[];
 const head='time,load_kw,pv_kw,buy,sell,online,charge_kwh,discharge_kwh,end_dc_kwh,end_soc_pct,import_kwh,export_kwh,purchase_yuan,credit_yuan,base_import_kwh,base_export_kwh,up_import_kwh,up_export_kwh';
 const detail=model.actual.series.map((r,i)=>{
   const b=model.base.series[i],u=model.up.series[i],m=meter?.[i];
   return [r.time,r.load*4,r.pv*4,r.buy,r.sell,+r.active,r.input,r.output,r.dc,r.soc,r.imported,r.exported,r.purchase,r.credit,
     b.imported,b.exported,u.imported,u.exported,...(m?[m.imported,m.exported,m.imported-r.imported,m.exported-r.exported]:[]),...metadata].map(x=>typeof x==='number'?Number(x.toFixed(9)):x).join(',');
 });
 return [head+(meter?',meter_import_kwh,meter_export_kwh,delta_in_kwh,delta_out_kwh':'')+(metadata.length?',unit,power_kw,capacity_kwh':''),...detail].join('\r\n')+'\r\n';
}

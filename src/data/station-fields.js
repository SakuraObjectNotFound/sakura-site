export function worksheet(s,zh){
 const t=(a,b)=>zh?a:b;
 const yuan=t('元','yuan');
 // Field keys are language independent. A sequence specifies its required length.
 const q=(key,cn,en,unit='',count=1,options=null)=>({key,label:t(cn,en),unit,count,options});
 return [
  {brief:t('为晚高峰选一台储能柜。先算最低放电需求，再查三台样机的功率和容量。','Cut the evening peak. Work back from the minimum discharge and choose one unit.'),
   hint:t('先看哪两格超过目标。每格只有四分之一小时。电池端得多拿一些，充电时还会损耗一次。','Find the two windows over target. Each lasts a quarter hour. Allow for losses first on discharge, then on recharge.'),
   fields:[q('delivered','晚间至少放出多少交流电','Minimum evening AC discharge','kWh'),q('swing','电池直流侧要减少多少','Required DC draw','kWh'),q('refill','夜间需从交流侧充入多少','AC energy to recharge','kWh'),
    q('pick','哪台能完成计划','Which unit can deliver?', '',1,s.choices.map(([p,c],i)=>['ABC'[i],'ABC'[i]+' · '+p+' kW / '+c+' kWh']))]},
  {brief:t('把刚才选的电池排进四个窗口。以交流侧为准，充电写正数，放电写负数。','Schedule your battery over the four windows. Use positive AC power for charge and negative for discharge.'),
   hint:t('每格总表 = 厂区原负荷 + 有符号充放功率。用直流满容量乘起始 SOC 得到底数，每格承接上一格。','Add signed battery power to the original load. Start from DC capacity times initial SOC. Carry each ending balance forward.'),
   fields:[q('powers','四格充放功率（充正放负）','Signed AC power (+ in, − out)','kW',4),q('grid','总表平均购电功率','Grid import power','kW',4),q('dc','每格末直流余量','DC balance at each end','kWh',4),q('soc','每格末 SOC','SOC at each end','%',4)]},
  {brief:t('监控只收目标柜。把点名和时间口径交代清楚，免得把隔壁柜也算进来。','Monitor just the requested cabinet. Keep adjacent equipment out and align clocks.'),
   hint:t('MQTT 主题逐层区分大小写。UTC 换北京时刻要加八小时。','MQTT topics are case sensitive at every level. Add eight hours to UTC for Beijing.'),
   fields:[q('topic','只接目标柜的 MQTT 订阅主题','Exact MQTT subscription for the target'),q('start','第一条收到的样本对应的北京时间','Beijing time of first arrival’s sample','HH:MM')]},
  {brief:t('给接班同事一份可复核的监控记录。序号按采样先后递增，日志按到达排。','Leave an auditable shift record. IDs increase with sample time. The log follows arrival order.'),
   hint:t('整组待核的号不能留一条凑数。年龄从有效样本的采样时刻起算。留意阈值是否包含等号。','Exclude every version of a conflicting ID. Age starts at sample time. Check whether equality triggers an alert.'),
   fields:[q('ids','有效序号，按采样顺序','Usable IDs in sample order','',3),q('repeats','完全重发的额外行数','Extra identical retries'),q('conflicts','整组待核的序号','ID held for review'),q('tail','最后到达的序号','Last arrival ID'),q('latest','最新有效序号','Latest usable ID'),q('mean','有效样本算术平均','Mean of usable samples','kW'),q('age','最新有效样本年龄','Latest usable sample age',t('分钟','min')),
    q('status','交班灯态','Status at handover','',1,[['stale',t('已过期','Stale')],['fresh',t('未过期','Fresh')]]),
    q('evidence','核对购电量靠什么','Evidence for billed imports','',1,[['mean',t('用样本均值乘整段时间','Extend the sample mean across the interval')],['meter',t('查同边界的结算表底','Check settlement readings at the same boundary')]])]},
  {brief:t('先核首版，再换掉一条表底。两版都要保留。比较哪一段越线，哪一笔钱真的动了。','Reconcile both versions of the meter. Compare the peak and what was actually charged.'),
   hint:t('每个连续表段内用止数减起数。中点一改，两边都重算。无储能对照用原负荷乘时长。','Subtract adjacent readings within each continuous block. A changed middle affects both neighbors. For the baseline, multiply original load by time.'),
   fields:[q('original','首版四格购电量','Initial imports','kWh',4),q('corrected','更正后四格购电量','Revised imports','kWh',4),q('peaks','四格最高平均功率，首版、更正','Peak average power, initial then revised','kW',2),q('fees','四格电能费，无储能、首版、更正','Energy charges, baseline, initial, revised',yuan,3),q('saving','更正后每个运行日省电能费','Daily energy saving after revision',yuan)]},
  {brief:t('只用更正后的版本。把本月这张表交给经营同事，再试一次其余时段冲高。','Use the revised bill. Prepare this month’s operating estimate and test a higher peak elsewhere.'),
   hint:t('先把两套方案分别放进整月比最大值。需量费只收一次。按交流放电量算变动成本，固定费每月扣一次。','Compare each plan against the rest of the month separately. Charge for the peak once. Use AC delivery for variable cost and deduct fixed expenses once.'),
   fields:[q('demand','月需量费，无储能、投运后','Monthly demand fees, before then after',yuan,2),q('variable','月变动成本','Monthly variable cost',yuan),q('net','月运营净节省','Monthly net savings',yuan),q('alternate','换其余峰值后的月净节省','Savings at alternate outside peak',yuan),
    q('investment','能据此给出真实回本期吗','Can we quote an actual payback period?','',1,[['known',t('可以，按这个月直接外推','Yes, extrapolate this month')],['unknown',t('还缺投资额和长期运行等依据','No, need capital costs and long-term evidence')]])]}
 ];
}

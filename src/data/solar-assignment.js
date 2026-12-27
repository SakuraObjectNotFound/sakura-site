// Values are independently checked against the public meter and interval replay in tests.
// Keep grading separate from the prompts. No intermediate answer key is rendered.
export const draftKey='solar:jiangwan:v1';
export const groups=[
 {name:['设备与策略','Equipment & policy'],slug:'01',items:[
  ['supply','连续供电要求折合交流电量','AC delivery required','kWh'],
  ['swing','要从电池里取多少直流电量','DC energy needed','kWh'],
  ['cabinet','选哪台样机','Your unit','',[['A','A · 75 kW / 320 kWh'],['B','B · 110 kW / 180 kWh'],['C','C · 100 kW / 240 kWh']]],
  ['usable','所选样机允许动用的直流电量','Usable DC range of your unit','kWh'],
  ['strategy','光伏有余量，柜子可用且未满，如何处理','PV surplus with an available battery below its ceiling','',[
    ['export','全部卖出，等夜间买电补仓','Sell all, grid-charge later'],
    ['store','按上限充电，其余上网','Charge, sell excess'],
    ['spill','放电并把电池的电一起上网','Also export battery power']]],
  ['carry','停机跨午夜，下一格的直流起点取什么','If offline across midnight, which DC balance starts the next interval?','',[
    ['initial','月初存量','Initial monthly balance'],['zero','零','Zero'],['last','上一格末存量','Previous closing balance']]]]},
 {name:['全月数据与运行','Month and operation'],slug:'02',items:[
  ['count','完整月表时段数','Intervals in the full month',''],
  ['gaps','原始缺测字段数','Missing source values',''],
  ['off','储能累计停机','Total storage downtime','h'],
  ['input','月交流充入','AC charged','kWh'],
  ['output','月交流放出','AC discharged','kWh'],
  ['soc','月末 SOC','Final SOC','%'],
  ['peak','月最高平均购电功率','Highest average grid import','kW'],
  ['day','月峰发生在 8 月几日','Day of August at peak',''],
  ['time','月峰窗口起点','Peak window start','HH:MM'],
  ['cause','这一格购电突增时，电池是什么状态','Battery status at that peak','',[
   ['low','已到最低 SOC','At minimum SOC'],['offline','停机，还有可用电量','Offline, above minimum'],['limit','已按最大功率放电','At discharge limit']]]]},
 {name:['结算与收益','Meter & costs'],slug:'03',items:[
  ['mismatch','双向不符的时段数','Intervals with a mismatch',''],
  ['imports','运行后购电量','Grid imports with storage','kWh'],
  ['exports','运行后上网量','Grid exports with storage','kWh'],
  ['purchase','运行后购电费','Purchase charges with storage','¥'],
  ['credit','运行后上网收入','Export revenue with storage','¥'],
  ['demand','运行后月需量费','Demand charge with storage','¥'],
  ['baseBill','只有光伏的应付账单','PV-only bill','¥'],
  ['bill','光伏与储能的应付账单','PV plus storage bill','¥'],
  ['cost','放电成本与固定费之和','Variable plus fixed cost','¥'],
  ['net','扣除成本后的月净节省','Monthly net savings','¥']]},
 {name:['停机复盘','Outage review'],slug:'04',items:[
  ['upPeak','假设不停机，月最高购电功率','Peak import without outages','kW'],
  ['upDay','假设不停机，月峰在 8 月几日','New peak day of August',''],
  ['upNet','假设不停机，月净节省','Monthly savings without outages','¥'],
  ['demandDelta','消除停机可少付的需量费','Demand fee reduction if outages are removed','¥'],
  ['shift','最后把放电起价单独改为 1.32 元/kWh，重跑后查 12 日末 SOC','Finally change only the threshold to 1.32 yuan/kWh. Replay and read end SOC on Aug 12','%'],
  ['conclusion','如何向经营同事解释差额','How would you explain the difference?','',[
    ['single','只需重算原月峰那一格','Reprice the old peak only'],
    ['replay','重算全月峰值和上网收入','Replay peak and exports'],
    ['scale','拿首日节省乘运行天数','Day one × operating days']]]]}
];

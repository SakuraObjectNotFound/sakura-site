// Each task is self-contained. Translations share measurements, field order and grading keys.
const field=(zh,en,unit='',options)=>({name:[zh,en],unit,options});
const group=(zh,en,cnHint,enHint,fields)=>({name:[zh,en],hint:[cnHint,enHint],fields});
const energy=(a,b)=>field(a,b,'kWh');
const qty=(a,b)=>field(a,b,'kW');
const money=(a,b)=>field(a,b,'¥');
const list=(a,b,unit)=>field(a,b,unit+'[]');
const table=(zh,en,rows)=>({head:[zh,en],rows});

const delivery=(next)=>[
 group('核第一张单','Check the schedule',
 '把每段分钟数除以 60，再乘该段功率。同一编号重发多次也只留一行。','Divide minutes by 60 before multiplying by power. Count each retransmitted ID once.',
 [field('独立功率记录数','Distinct power records'),energy('入口计划','Planned at entrance'),energy('交流端送出','AC output')]),
 group('查两块表','Read both meters',
 '旧表单独做减法，新表从接手读数算起。把两段相加，再和扣除站用后的电量比。','Take a difference on each meter. Check the sum against AC output minus station consumption.',
 [energy('旧表电量','Old meter'),energy('新表电量','New meter'),energy('入口实收','Delivered at entrance'),energy('站内消耗','Station load')]),
 group('找出缺口','Locate the shortfall',
 '按时间对齐计划和实收。余量从交流端起始量扣掉交流端送出，不能只减入口实收。','Align planned and delivered intervals. Deduct the entire AC output from starting energy, including station load.',
 [field('少供时段','Short interval','',(next?['15:00–15:15','15:15–15:45','15:45–16:00','16:00–16:30']:['18:00–18:20','18:20–19:00','19:00–19:30','19:30–20:00']).map(s=>[s,s])),
  energy('少供电量','Undelivered energy'),energy('期末余量','Energy remaining'),
  field('优先复核什么？','What needs checking first?','',[
    ['全部时段的合计电量不够','Total energy was too low'],
    ['两块表的起数必须相同','Both meters need the same initial reading'],
    ['该段需求加站用是否超过交流上限','Whether demand plus station load exceeded the AC limit in that interval']])]),
 ...(next?[group('挪走一度电之后','After shifting one kWh',
  '同样的电量，用半小时和一刻钟分别除。先算场馆，再加站用，最后把所有段的能量相加。','Divide the same energy by half an hour and by a quarter hour separately. Add station load and check all intervals.',
  [qty('调整后 B 段入口','Revised B demand'),qty('调整后 C 段入口','Revised C demand'),qty('新交流峰值','New AC peak'),energy('新期末余量','New remainder'),field('能否全额满足？','All intervals supplied?','',[['能','Yes'],['不能','No']])])]:[])
];

const windowGroup=(a,b)=>group(a,b,
 '按采样时间排序。窗尾恰好落在终点的那笔留给下一格。先标待核，再数分母。','Sort by sample time. A point at the stop belongs in the next window. Remove unresolved keys before choosing the denominator.',
 [field('计划笔数','Expected samples'),list('有效序号，按采样先后','Usable IDs in sample order','ID'),field('温度合计','Sum of readings','°C'),field('均温','Mean','°C')]);
const accounting=(revised)=>group(revised?'再算更正版':'先算初版',revised?'Revised bill':'Original bill',
 revised?'先把更正全部抄到一份新表上。一个时刻可以同时是前一格的终点和后一格的起点。':'基准费按度算，偏差价按兆瓦时标。先用本格实际减基准，记下正负号。',
 revised?'Apply all changes before differencing. One timestamp can close one interval and open the next.':'Price base energy per kWh. Subtract base from actual, keep the sign and convert to MWh before using the deviation rate.',
 [list('各格用量','Interval imports','kWh'),list('各格费用','Interval charges','¥'),energy('整段电量','Total imports'),money('应付','Total due')]);
const settlement=next=>[accounting(false),accounting(true),
 group('能签字吗？','Sign off?',
 '用末读数减首读数核对各段之和。对照两版，沿每个改动的表底往前、往后各找一格。','Check the sum against final minus initial reading. Look one interval either side of each changed reading.',
 [money('更正版减初版','Revised minus original'),field('漏改的时段','Missed interval','',(next?['20:00–20:15','20:15–20:30','20:30–20:45','20:45–21:00']:['22:00–22:15','22:15–22:30','22:30–22:45']).map(s=>[s,s])),
 field('对试算单的处理','Decision on draft','',[
  ['通过，和更正版相符','Accept as correct'],['退回，试算少收','Return, undercharged'],['退回，试算多收','Return, overcharged']]),
 money('试算与应付相差多少，填正数','Absolute difference from draft')])];

const clockNote=['时钟一致，同一专用支路。两块表都是单向累计 kWh，已折算、未回绕，交接无缝且不重叠。各段功率恒定，交流端仅供应场馆与站内两路，无其他损耗或补电。相同编号同值是重发。','Clocks agree. Scaled cumulative kWh readings cover one branch, with no rollover, gap or overlap at replacement. AC power is constant within each interval and supplies only the site and station. No recharge or further losses. Identical IDs and values are retries.'];
const billNote=['这是模拟购电合同。每 15 分钟计一次，买方付出记正。每格费用为基准量乘基准单价，再加实际减基准的差量乘偏差价。价签标在时段起点。总表正向累计，已折算，无换表或回绕。','Simulated purchase contract. Positive amounts are payments. Each 15-minute charge is base volume times base rate, plus actual minus base volume priced at the deviation rate. Price labels mark interval starts. Import readings are cumulative and scaled, with no replacement or rollover.'];
const sensorNote=['所有时刻是同一天的 UTC。数据来自同一探头、同一次启动，按收到先后列出。以探头、启动号和序号识别样本，同号同采样时刻同值只算一次。按采样时刻取起点，舍终点。每笔有效样本权重相同。','All times are UTC on one day. Rows are in receipt order from one sensor in one boot. Group by sensor, boot and sequence. Count identical samples once. Filter on sample time, including start and excluding stop. Weight valid readings equally.'];

export const projects=[
 {id:'storage',title:['图书馆延时开放','Late hours at the library'],
 intro:['值班室有两张回单，站里说还有余电，馆里说少收了。请核对两小时的供电，找出哪一段值得追问。','The station reports energy left. The library reports a short delivery. Audit two hours and identify the interval to question.'],
 facts:[clockNote,['18:00 可从交流端交付 15.2 kWh，上限 8.6 kW，站用恒为 0.6 kW。20:00 结束，19:00 换表。','At 18:00 the AC side has 15.2 kWh available, limited to 8.6 kW. Station load is 0.6 kW. End at 20:00. Meter changed at 19:00.']],
 tables:[
 table(['起点','分钟','馆方计划 kW'],['Start','Minutes','Planned kW'],[['18:00',20,6],['18:20',40,7.5],['19:00',30,9],['19:30',30,5]]),
 table(['编号','起点','交流 kW'],['ID','Start','AC kW'],[['A','18:00',6.6],['B','18:20',8.1],['C','19:00',8.6],['B','18:20',8.1],['D','19:30',5.6]]),
 table(['表','时刻','表底 kWh'],['Meter','Time','Reading kWh'],[['A','18:00',412.5],['A','19:00',419.5],['B','19:00',3],['B','19:30',7],['B','20:00',9.5]])],
 groups:delivery(false),tools:['delivery','meters','integrate'],lessons:['storage-08','storage-16','storage-17']},
 {id:'storage-next',title:['冰场的十五分钟','Fifteen minutes at the rink'],
 intro:['冰场愿意把一度电的任务往后挪。先查清旧计划少在哪一段，再判断新方案能否兑现。','The rink can reschedule a task worth one kWh. Find the gap in the original schedule, then check the revised one.'],
 facts:[clockNote,['15:00 交流端起始可交付量 12.7 kWh，持续上限 8.8 kW，站用 0.8 kW。16:30 结束。15:45 换表，旧表 230 → 235.5，新表 2 → 7 kWh。','At 15:00 the AC side has 12.7 kWh and an 8.8 kW limit. Station load is 0.8 kW. End at 16:30. At the 15:45 changeover the old meter spans 230 → 235.5 and the new one 2 → 7 kWh.'],
 ['改计划时，从 B 段均匀减去 1 kWh，全部均匀移到 C 段。其余不变，按新计划尽力供电。','For the revision, remove 1 kWh evenly from B and distribute it evenly across C. Keep everything else fixed and supply as much of the new schedule as possible.']],
 tables:[table(['段','起点','分钟','计划 kW'],['Slot','Start','Min','Plan kW'],[['A','15:00',15,6],['B','15:15',30,10],['C','15:45',15,4],['D','16:00',30,8]]),
 table(['收到编号','起点','交流 kW'],['ID','Start','AC kW'],[['A','15:00',6.8],['B','15:15',8.8],['D','16:00',8.8],['B','15:15',8.8],['C','15:45',4.8]])],
 groups:delivery(true),tools:['delivery','runtime','meters'],lessons:['storage-01','storage-14','storage-17']},
 {id:'cloud',title:['交班纸上的两个问号','The handover log'],
 intro:['日志有五行，面板只画出三个点。交班纸写着“少两条，待补”。请查清能否签字。','The log has five rows. The panel plots three points. Should you sign a note saying two readings are missing?'],
 facts:[sensorNote,['class/D/inlet/temperature 在 14:00 至 14:03 每逢整分采一笔，含两端，启动号 6。14:04 独立查库，按采样顺序读到 71/23、72/35、73/26、74/24，采样时刻与日志一致。面板按原始点展示，无聚合或补值。','class/D/inlet/temperature samples every full minute from 14:00 through 14:03 inclusive, boot 6. At 14:04 a separate database read gives 71/23, 72/35, 73/26, 74/24 in sample order, with times matching the log. The panel uses raw points, with no aggregation or fill.']],
 tables:[table(['收到','采样','序号','°C'],['Received','Sampled','ID','°C'],[['14:00:02','14:00',71,23],['14:02:02','14:02',73,26],['14:02:06','14:02',73,26],['14:03:02','14:03',74,24],['14:03:15','14:01',72,35]])],
 groups:[group('分清收到和采到','Receipt vs sample',
 '按柜号、测点、启动号和序号归组，收到时刻不参与识别。','Group by cabinet, point, boot and sequence. Receipt time is not part of the key.',
 [field('重发的序号','Repeated ID'),field('最后收到的序号','Last received ID'),field('采样最晚的序号','Latest sampled ID')]),
 windowGroup('原图 14:00 至 14:03','Original 14:00 to 14:03'),windowGroup('复查 14:00 至 14:04','Recheck 14:00 to 14:04'),
 group('交班意见','Handover decision','查库结果和面板的终点都要写进交接记录。','Use both the database check and the panel stop.',
 [field('签字吗？','Sign the note?','',[['退回，日志有重发，面板有时间边界','Return it. There is a retry and a window boundary.'],['签字，五行就该画五点','Sign. Five rows require five points.'],['退回，最后收到的一笔一定丢失','Return it. The last receipt is definitely lost.']])])],
 tools:['events','samples','topics'],lessons:['cloud-04','cloud-10','cloud-15']},
 {id:'cloud-next',title:['冰场回风口的两张标签','Two labels on a rink reading'],
 intro:['K 探头交了七行日志。同一序号出现两个温度，值班员想直接取最后一个。请重新交班。','Probe K sent seven log rows. One ID has two temperatures. A colleague proposes keeping the last one. Prepare a new handover.'],
 facts:[sensorNote,['K 的主题是 rink/K/return/temp，邻柜是 rink/L/return/temp。K 从 08:00 到 08:04 每逢整分一笔，含两端。表中只列 K，08:05 前全收到。同号异值整组待核，两张图都先排除它。最后才拿到独立记录，确认 23 号为 8 ℃。','K publishes to rink/K/return/temp. Its neighbor uses rink/L/return/temp. Expect K each full minute from 08:00 through 08:04 inclusive. Only K is shown, all received by 08:05. Hold out the whole key on conflict in both windows. Only afterwards does an independent record confirm ID 23 as 8 °C.']],
 tables:[table(['采样','序号','°C'],['Sampled','ID','°C'],[['08:00',21,4],['08:02',23,7],['08:00',21,4],['08:03',24,6],['08:02',23,8],['08:04',25,9],['08:01',22,5]])],
 groups:[group('先隔离有疑问的记录','Triage the log','关注整组的值是否一致。只收 K 时，主题中柜号要写明。','Check every value in each group. Name the cabinet if you need only K.',
 [field('只收该测点的过滤器','Filter for this exact point','',[
   ['rink/+/return/temp','rink/+/return/temp'],['rink/K/return/temp','rink/K/return/temp'],['rink/#','rink/#']]),
 field('同值重发序号','Identical retry ID'),field('同号冲突序号','Conflicting ID'),field('最后收到的序号','Last received ID')]),
 windowGroup('核实前 08:00 至 08:04','Before review 08:00 to 08:04'),windowGroup('核实前 08:00 至 08:05','Before review 08:00 to 08:05'),
 group('独立记录到了','Independent evidence arrives','只让核准的读数回到分子和分母，各一次。','Restore the verified reading only once to both the sum and count.',
 [field('核准后五分钟均温','Verified five-minute mean','°C'),field('核准前可以写丢包吗？','Could you claim packet loss before verification?','',[['可以，均值少用一条','Yes, one item is absent from the mean.'],['可以，最后一行来晚了','Yes, the last record arrived late.'],['不能，收到冲突记录仍需核实','No, a conflict needs resolution.']])])],
 tools:['events','samples','topics'],lessons:['cloud-02','cloud-04','cloud-14']},
 {id:'market',title:['小剧场重开账单','A revised theater bill'],
 intro:['会计只给第二格加了 0.75 元，试算单写着 65.75 元。把三格费用重新列一遍。','The accountant added 0.75 yuan to the second interval alone and submitted 65.75 yuan. Reprice all three intervals.'],
 facts:[billNote,['T7 总表，22:00 到 22:45，基准单价 0.40 元/kWh。起数 800 kWh。22:30 的累计读数更正为 905 kWh，其余不变。','Meter T7 from 22:00 to 22:45. Base rate 0.40 yuan/kWh. Start at 800 kWh. Replace only the cumulative reading at 22:30 with 905 kWh.']],
 tables:[table(['起点','基准 kWh','偏差 元/MWh','原止数 kWh'],['Start','Base kWh','Rate ¥/MWh','Old end kWh'],[['22:00',40,600,850],['22:15',60,150,900],['22:30',50,-100,945]])],
 groups:settlement(false),tools:['correction','deviation','tariff'],lessons:['market-basics','market-07','market-15']},
 {id:'market-next',title:['冰场夜班的两次更正','Two corrections on the night shift'],
 intro:['同一晚有两次抄表更正。有人只改第二、三格，送来一张 55.20 元的试算单。请核对整晚四格。','Two readings changed. A colleague updated intervals two and three only, submitting 55.20 yuan. Audit all four intervals.'],
 facts:[billNote,['20:00 至 21:00，起数 600 kWh，基准单价 0.50 元/kWh。同时把 20:30 更正为 646、20:45 更正为 676 kWh，其余不变。','20:00 to 21:00, starting at 600 kWh. Base rate 0.50 yuan/kWh. Replace the 20:30 and 20:45 readings together with 646 and 676 kWh respectively. No other changes.']],
 tables:[table(['起点','基准 kWh','偏差 元/MWh','原止数 kWh'],['Start','Base kWh','Rate ¥/MWh','Old end kWh'],[['20:00',20,450,620],['20:15',28,-200,650],['20:30',26,700,674],['20:45',30,300,704]])],
 groups:settlement(true),tools:['correction','deviation','tariff'],lessons:['market-04','market-07','market-15']}
];

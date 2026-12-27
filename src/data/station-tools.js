// All rates and loads are illustrative. Never sends commands or reads a live meter.
export const stationTools=[
 {id:'dispatch',lessons:['storage-01','storage-16','station-01','station-02'],icon:'calculator',
 title:['充放电与 SOC 台账','Charge, discharge & SOC'],
 keys:'选型 充放电 削峰 填谷 调度 效率 SOC 工商业 BESS sizing clipping dispatch',
 summary:['逐格算电池余量、总表功率和越界位置。','Check stored energy, grid load and limits interval by interval.'],
 note:['每行按时间先后填交流侧恒定功率。充电写正数，放电写负数。双向功率上限相同，损耗已计入两段效率。间隔中电池静置。只查填入的时段，不自动削去越界值。','Enter constant AC power in order. Charge is positive, discharge negative. Both directions share one rating. Efficiencies include losses. Storage idles between rows. Only listed intervals are tested. Violations are shown without clipping.'],
 fields:[['直流满容量 (kWh)','DC capacity (kWh)','60'],['交流上限 (kW)','AC rating (kW)','40'],['初始 SOC (%)','Starting SOC (%)','20'],['最低 SOC (%)','Minimum SOC (%)','10'],['最高 SOC (%)','Maximum SOC (%)','90'],['充电效率 (%)','Charge efficiency (%)','80'],['放电效率 (%)','Discharge efficiency (%)','90'],['总表目标上限 (kW)','Grid ceiling (kW)','200'],['分钟, 原负荷 kW, 充正放负 kW','Minutes, original load kW, signed charge kW','30,150,40\n30,210,-10\n15,237.6,-37.6','lines']]},
 {id:'tou-meter',lessons:['market-15','market-17','storage-17','station-05'],icon:'calculator',
 title:['分时总表与需量复核','Time-of-use meter review'],
 keys:'分时电价 分时电费 结算 四格 需量 更正 读数 工商业 TOU import bill readings',
 summary:['读两版总表，比较用电量、时段均功率与电费。','Compare two meter versions for usage, interval demand and energy charges.'],
 note:['每行是独立的固定窗口，填同一只已折算购电表的两版起止读数。相邻窗口共用的读数改两处。跨空档另起一行，未改的照抄。每行一个分时单价，窗口内不跨价。峰值仅限所列窗口。','Each row stands alone. Supply two versions of scaled import readings. Revise a shared boundary in both adjacent rows. Start fresh after gaps. Copy unchanged readings. One flat price per window. Peaks cover the listed windows only.'],
 fields:[['每窗分钟数','Minutes per window','15'],['原起, 原止, 新起, 新止 (kWh), 单价 (元/kWh)','Old start, old end, new start, new end (kWh), yuan/kWh','120,140,120,139,0.8\n140,156,139,156,1.1','lines']]},
 {id:'monthly',lessons:['market-17','market-15','station-06'],icon:'calculator',
 title:['月净节省与峰值敏感性','Monthly savings & peak sensitivity'],
 keys:'净收益 成本 回本 需量电费 运营 经济性 敏感性 电量电费 demand monthly savings economics',
 summary:['把电能费、需量费与成本分开，试一试别的时段冲高会怎样。','Separate energy, demand and costs. Test another peak outside the project windows.'],
 note:['虚构合同。每天重复同一组窗口，未列时段电能费不变。月最大需量按所有固定窗口只收一次。电能费只填一个运行日的合计，变动成本按交流放出电量计。正值为节省，负值为增支。不含投资和融资。','Illustrative contract. Each operating day repeats. Energy charges elsewhere stay equal. Demand is charged once on the highest fixed-window average in the month. Enter one day of energy charges. Variable cost is per AC kWh delivered. Negative savings mean extra expense. Excludes capital and financing.'],
 fields:[['运行天数 (1–31)','Operating days (1–31)','22'],['原日电能费 (元)','Daily energy charge before (yuan)','250'],['新日电能费 (元)','Daily energy charge after (yuan)','230'],['原窗口最高 (kW)','Listed peak before (kW)','200'],['新窗口最高 (kW)','Listed peak after (kW)','165'],['其余共同最高 (kW)','Peak elsewhere (kW)','180'],['假如其余最高改为 (kW)','Alternate peak elsewhere (kW)','205'],['需量单价 (元/kW·月)','Demand price (yuan/kW per month)','25'],['每日交流放出 (kWh)','Daily AC discharge (kWh)','40'],['变动单价 (元/kWh)','Variable cost (yuan/kWh)','0.1'],['每月固定成本 (元)','Monthly fixed cost (yuan)','150']]}
];

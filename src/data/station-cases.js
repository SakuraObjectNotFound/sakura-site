export const sites=[
 {id:'cold',name:['南桥冷库','Nanqiao cold store'],load:[350,300,540,522],target:450,
  choices:[[80,160],[100,50],[100,80]],low:10,high:90,inEff:90,outEff:90,
  topic:'cold/N1/pcs/power',other:'cold/N2/pcs/power',utc:9,review:10,threshold:5,
  log:[[0,101,90],[2,103,88],[0,101,90],[3,104,90],[2,103,90],[1,102,90]],
  night:[12000,12112.5,12212.5],peak:[18000,18115,18225],revision:18112.5,prices:[.3,.3,1.2,1.2],
  days:20,otherPeak:470,alternate:555,rate:30,unitCost:.08,fixed:180},
 {id:'mill',name:['北港织造厂','Northport textile mill'],load:[302,325,463,445],target:400,
  choices:[[80,50],[70,100],[85,45]],low:20,high:85,inEff:80,outEff:90,
  topic:'mill/M4/pcs/power',other:'mill/M3/pcs/power',utc:10,review:8,threshold:5,
  log:[[1,402,60],[2,403,64],[0,401,62],[3,404,63],[3,404,63],[1,402,63]],
  night:[15000,15094.25,15194.25],peak:[19000,19097,19200],revision:19100,prices:[.4,.4,1.25,.95],
  days:24,otherPeak:390,alternate:480,rate:26,unitCost:.1,fixed:210}
];
export const steps=[
 ['设备选型','Sizing','dispatch'],['充放电策略','Dispatch','dispatch'],['采集点位','Telemetry','topics'],
 ['监控交班','Handover','events'],['电表结算','Settlement','tou-meter'],['月度收益','Savings','monthly']
];
export const clock=(hour,m=0)=>[hour,m].map(n=>String(n).padStart(2,'0')).join(':');
export const times=s=>[clock(0),clock(0,15),clock(s.utc+8),clock(s.utc+8,15)];

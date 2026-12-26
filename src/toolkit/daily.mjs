// Calendar dates are stored as integer UTC days, independent of local DST.
const day = 86400000;
const dateString = t => new Date(t).toISOString().slice(0,10);
const round = n => Number.isFinite(n) ? Number(n.toPrecision(12)) : NaN;
function parseDate(s, error) {
  const n = Date.parse(s+'T00:00:00Z');
  if (!Number.isFinite(n) || dateString(n)!==s || s<'1000-01-01' || s>'9999-12-31') throw Error(error);
  return n;
}
function clock(s,error) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(s)) throw Error(error);
  return +s.slice(0,2)*60 + +s.slice(3);
}
function number(s,error) {
  if (!/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(String(s).trim()) || !Number.isFinite(+s)) throw Error(error);
  return +s;
}
function whole(n,min,max,error) {
  if (!Number.isInteger(n)||n<min||n>max) throw Error(error);
  return n;
}
// A small expression grammar. No evaluation of scripts or object/property access.
function evaluate(input,bad,zero) {
  const src=input.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  let pos=0;
  function eat(token) {
    while(/\s/.test(src.charAt(pos))) pos++;
    if(src.charAt(pos)!==token)return false;
    pos++;
    return true;
  }
  function factor() {
    if(eat('+'))return factor();
    if(eat('-'))return -factor();
    let n;
    if(eat('(')){
      n=sum();
      if(!eat(')'))throw Error(bad);
    }else{
      const m=/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(src.slice(pos));
      if(!m)throw Error(bad);
      n=number(m[0],bad);
      pos+=m[0].length;
    }
    return eat('^') ? n**factor() : n;
  }
  function product() {
    let n=factor();
    while(true) {
      if(eat('*'))n*=factor();
      else if(eat('/')){
        const d=factor();
        if(d===0)throw Error(zero);
        n/=d;
      } else return n;
    }
  }
  function sum() {
    let n=product();
    while(true){
      if(eat('+'))n+=product();
      else if(eat('-'))n-=product();
      else return n;
    }
  }
  if(src.length>240)throw Error(bad);
  const result=sum();
  if(pos!==src.length||!Number.isFinite(result))throw Error(bad);
  return result;
}
const units={
  length:{mm:.001,cm:.01,m:1,km:1000,in:.0254,ft:.3048,yd:.9144,mi:1609.344},
  area:{'cm²':.0001,'m²':1,'km²':1e6,ha:1e4,'ft²':.09290304,acre:4046.8564224,'亩':2000/3},
  volume:{mL:.001,L:1,'m³':1000,'US gal':3.785411784,'US fl oz':.0295735295625},
  weight:{mg:.000001,g:.001,kg:1,t:1000,oz:.028349523125,lb:.45359237,'市斤':.5},
  data:{bit:.125,B:1,kB:1e3,MB:1e6,GB:1e9,TB:1e12,KiB:1024,MiB:1024**2,GiB:1024**3,TiB:1024**4},
  speed:{'m/s':1,'km/h':1/3.6,mph:.44704,kn:1852/3600},
  temperature:{'°C':1,'°F':1,K:1},
  time:{ms:.001,s:1,min:60,h:3600,d:86400}
};
// Find all matching instants for a local clock time. An offset can change
// inside a day. A gap has no answer and a repeated hour can have two.
function zonedTimes(input,zone,bad) {
  const [d,c]=input.split('T');
  const naive=parseDate(d,bad)+clock(c,bad)*60000;
  const format=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
  function wall(time){
    const p=Object.fromEntries(format.formatToParts(time).map(x=>[x.type,x.value]));
    return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute,+p.second);
  }
  const offsets=new Set([-2,0,2].map(i=>wall(naive+i*day)-(naive+i*day)));
  return [...offsets].map(offset=>naive-offset).filter(t=>wall(t)===naive).sort((a,b)=>a-b);
}
function calendarFold(s) {
  const encoder=new TextEncoder();
  let len=0,out='';
  for(const c of s){
    const bytes=encoder.encode(c).length;
    if(len+bytes>75){out+='\r\n ';len=1}
    len+=bytes;out+=c;
  }
  return out;
}
function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    let n;
    do {n=crypto.getRandomValues(new Uint32Array(1))[0]} while(n>=Math.floor(2**32/(i+1))*(i+1));
    const j=n%(i+1);
    [a[j],a[i]]=[a[i],a[j]];
  }
}
const stamp=t=>new Date(t).toISOString().slice(0,19).replace(/[-:]/g,'')+'Z';
const safeIcs=s=>s.trim().replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\r\n?|\n/g,'\\n');
const zoneLabels=[
  ['Asia/Shanghai','北京 · 上海','Beijing · Shanghai'],['Asia/Hong_Kong','香港','Hong Kong'],['Asia/Tokyo','东京','Tokyo'],['Asia/Singapore','新加坡','Singapore'],['Asia/Kolkata','新德里','New Delhi'],['Asia/Dubai','迪拜','Dubai'],['Europe/London','伦敦','London'],['Europe/Paris','巴黎','Paris'],['Europe/Berlin','柏林','Berlin'],['America/New_York','纽约','New York'],['America/Chicago','芝加哥','Chicago'],['America/Los_Angeles','洛杉矶','Los Angeles'],['America/Toronto','多伦多','Toronto'],['Pacific/Auckland','奥克兰','Auckland'],['Australia/Sydney','悉尼','Sydney'],['UTC','协调世界时','UTC']
];

/** @returns {import('./types').Tool[]} */
export function tools(zh){
  const t=(cn,en)=>zh?cn:en;
  const table=(headers,rows,summary)=>({table:{headers,rows},summary});
  const field=(key,type,cn,en,value,attr={})=>({key,label:t(cn,en),type,value,...attr});
  const num=(key,cn,en,value,min=-1e12,max=1e12,step='any')=>field(key,'number',cn,en,value,{min,max,step});
  const select=(key,cn,en,options,value)=>field(key,'select',cn,en,value??options[0][0],{options});
  const lines=(cn,en,rows=5)=>field('lines','textarea',cn,en,'',{rows,maxLength:50000});
  const inputErr=t('请检查输入的数字和单位。','Check the numbers and units.');
  const dateErr=t('请输入有效日期和时间。','Enter a valid date and time.');
  const calc=t('计算','Calculate');
  const unitNames={length:t('长度','Length'),area:t('面积','Area'),volume:t('体积','Volume'),weight:t('质量','Mass'),data:t('存储','Storage'),speed:t('速度','Speed'),temperature:t('温度','Temperature'),time:t('时间','Time')};
  const labelUnit=key=>key==='市斤'?t('市斤','jin (500 g)'):key==='亩'?t('亩','mu'):key;
  const choices=Object.entries(units).flatMap(([group,map])=>Object.keys(map).map(key=>[key,unitNames[group]+' · '+labelUnit(key)]));
  const zones=zoneLabels.map(([zone,cn,en])=>[zone,t(cn,en)+' · '+zone]);
  const zone=select('zone','所在时区','Source time zone',zones);
  const when=field('when','datetime-local','当地日期和时间','Local date and time','');
  const timeGap=t('这个当地时间不存在，可能遇到了夏令时跳时。','That local time does not exist. Check for a daylight saving gap.');
  return [
    {id:'date-span',category:'time',icon:'calendar-days',title:t('日期间隔与工作日','Days and workdays'),
      description:t('数两个日期之间的天数、周末和工作日，可排除自定假日。','Count days, weekends and weekdays between dates, excluding custom holidays.'),
      keywords:'天数计算 日期差 倒计时 上班 几天 weekdays business days duration holidays',action:calc,
      fields:[field('start','date','开始日期','Start date',''),field('end','date','截止日期','End date',''),field('inclusive','checkbox','计入截止日','Include end date',false),field('holidays','textarea','额外休息日，每行一个日期','Additional days off, one per line','',{optional:true,placeholder:'2026-01-01',rows:3,maxLength:12000})],
      note:t('默认计入开始日，排除截止日。周六日休息，未内置节假日和调休。','Includes the start date by default. Saturdays and Sundays are weekends. No holiday calendar is assumed.'),
      sample:{start:'2026-01-01',end:'2026-01-08',holidays:'2026-01-01'},
      run({start,end,inclusive,holidays=''}){
        const a=parseDate(start,dateErr),b=parseDate(end,dateErr);
        if(b<a)throw Error(t('截止日期不能早于开始日期。','The end date must be on or after the start.'));
        const n=(b-a)/day+Number(!!inclusive);
        const off=new Set(holidays.trim().split(/\s+/).filter(Boolean).map(s=>parseDate(s,dateErr)));
        const weekend=d=>[0,6].includes(new Date(d).getUTCDay());
        let weekends=Math.floor(n/7)*2;
        for(let i=0;i<n%7;i++)if(weekend(a+i*day))weekends++;
        const extra=[...off].filter(d=>a<=d&&d<a+n*day&&!weekend(d)).length;
        return table([t('类型','Type'),t('天数','Days')],[[t('全部','Total'),n],[t('周末','Weekend'),weekends],[t('额外休息','Extra days off'),extra],[t('工作日','Workdays'),n-weekends-extra]],n+t(' 天，含 ',' days, including ')+(n-weekends-extra)+t(' 个工作日',' workdays'));
      }},
    {id:'time-zones',category:'time',icon:'globe',title:t('跨时区会议换算','Meeting time zones'),
      description:t('对照多个城市的当地时间，标出跨日与夏令时重叠。','Compare local times in multiple cities, including date changes and repeated hours.'),
      keywords:'世界时间 时差 UTC timezone DST time zone converter 国际会议',action:t('换算时间','Compare times'),fields:[when,zone],
      sample:{when:'2026-05-06T19:00',zone:'Asia/Shanghai'},
      run({when,zone}){
        const times=zonedTimes(when,zone,dateErr);
        if(!times.length)throw Error(timeGap);
        return table([t('城市','City'),...times.map(stamp)],zoneLabels.map(([id,cn,en])=>[t(cn,en),...times.map(n=>new Intl.DateTimeFormat(zh?'zh-CN':'en-GB',{timeZone:id,hourCycle:'h23',dateStyle:'medium',timeStyle:'short'}).format(n))]),times.length>1?t('该时间重复出现，列出两种可能。','This hour repeats. Both instants are shown.'):zone+' · '+when.replace('T',' '));
      }},
    {id:'work-hours',category:'time',icon:'clock-3',title:t('工时与排班汇总','Timesheet totals'),
      description:t('粘贴多天打卡记录，自动合计跨夜班次和休息时间。','Paste shifts and breaks to total work time, including overnight shifts.'),
      keywords:'加班 时长 上下班 计时 排班 工时统计 time sheet hours minutes overtime',action:t('合计工时','Total hours'),
      fields:[{...lines('每行填写开始、结束和休息分钟数','One shift per line, start, end and break minutes'),placeholder:'09:00 18:30 60'}],
      note:t('结束早于开始按次日计算。相同时间按零小时处理。各行独立，不扣除重叠。','An earlier end rolls into tomorrow. Identical times count as zero. Rows are added independently.'),
      sample:{lines:'09:00 18:30 60\n22:15 06:30 30'},
      run({lines}){
        const shifts=lines.trim().split(/\r?\n/);
        if(shifts.length>366)throw Error(t('最多 366 行。','Limit to 366 shifts.'));
        let total=0;
        const rows=shifts.map((line,i)=>{
          const msg=t('请检查第 ','Check shift ')+(i+1)+t(' 行的时间与休息时长。','.');
          const parts=line.trim().split(/[\s,，]+/);
          if(parts.length<2||parts.length>3)throw Error(msg);
          const [a,b,r='0']=parts;
          const minutes=(clock(b,msg)-clock(a,msg)+1440)%1440;
          const pause=whole(+r,0,minutes,msg);
          total+=minutes-pause;
          return [a,b,pause,minutes-pause];
        });
        return table([t('开始','Start'),t('结束','End'),t('休息（分）','Break (min)'),t('工作（分）','Work (min)')],rows,Math.floor(total/60)+t(' 小时 ',' h ')+total%60+t(' 分钟',' min'));
      }},
    {id:'calendar-event',category:'office',icon:'calendar-plus',title:t('日历邀请文件','Calendar invitation'),
      description:t('为会议或活动生成 .ics 文件，下载后导入手机或电脑日历。','Create an .ics event file for a phone or desktop calendar.'),
      keywords:'iCalendar 会议提醒 日程 生成 ICS calendar invite event Outlook',action:t('生成日程','Create event'),
      fields:[field('name','text','活动名称','Event title','',{maxLength:180,wide:true}),when,zone,num('minutes','持续分钟数','Duration in minutes',60,1,10080,1),field('place','text','地点','Location','',{optional:true,maxLength:250})],
      sample:{name:t('周末读书会','Weekend book club'),when:'2027-03-06T14:00',zone:'Asia/Shanghai',minutes:90,place:t('图书馆二楼','Library, floor 2')},
      run({when,zone,minutes,name,place=''}){
        const times=zonedTimes(when,zone,dateErr);
        if(!times.length)throw Error(timeGap);
        if(times.length>1)throw Error(t('该时间重复出现，请改用 UTC 指定时刻。','That hour repeats. Enter the intended time in UTC.'));
        const end=times[0]+whole(minutes,1,10080,inputErr)*60000;
        if(!name.trim()||new Date(end).getUTCFullYear()>9999)throw Error(dateErr);
        const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//objectnotfound//Tools//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@objectnotfound.top','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(times[0]),'DTEND:'+stamp(end),'SUMMARY:'+safeIcs(name),'LOCATION:'+safeIcs(place),'END:VEVENT','END:VCALENDAR'].map(calendarFold).join('\r\n')+'\r\n';
        return {text:name.trim()+'\n'+when.replace('T',' ')+' · '+zone+' · '+minutes+' min',files:[{name:'event.ics',blob:new Blob([data],{type:'text/calendar;charset=utf-8'})}]};
      }},
    {id:'units',category:'convert',icon:'ruler',title:t('常用单位换算','Unit converter'),
      description:t('选择起始单位，一次列出同类换算值。支持长度、温度、容量等八类。','Start with one unit and see every equivalent in its group, including temperature and storage.'),
      keywords:'单位换算 厘米 公里 英寸 面积 亩 千克 斤 重量 速度 体积 毫升 摄氏 华氏 千米 字节 GB MB mm cm kg lb ft length area convert',action:t('换算','Convert'),
      fields:[num('amount','数值','Value',1),select('unit','起始单位','From unit',choices,'m')],sample:{amount:1,unit:'GiB'},
      run({amount,unit}){
        const map=Object.values(units).find(x=>Object.hasOwn(x,unit));
        if(!map||!Number.isFinite(amount))throw Error(inputErr);
        let base=amount*map[unit];
        if(map===units.temperature) {
          base=unit==='K'?amount-273.15:unit==='°F'?(amount-32)*5/9:amount;
          if(base< -273.150000001)throw Error(t('低于绝对零度。','Below absolute zero.'));
        }
        return table([t('单位','Unit'),t('数值','Value')],Object.keys(map).map(k=>[labelUnit(k),round(k===unit?amount:k==='K'?Math.max(0,base+273.15):k==='°F'?base*9/5+32:base/map[k])]),amount+' '+labelUnit(unit));
      }},
    {id:'calculator',category:'math',icon:'calculator',title:t('多行计算器','Batch calculator'),
      description:t('像写便签一样逐行算式，支持括号、次方、科学计数和合计。','Run one expression per line with parentheses, powers, scientific notation and a grand total.'),
      keywords:'计算器 在线计算 加减乘除 数学 求和 arithmetic math sum evaluate expressions',action:calc,
      fields:[{...lines('算式，每行一条','Expressions, one per line'),placeholder:'(35 + 18) × 2\n7.5 ^ 2'}],
      note:t('支持 + − × ÷ / * ^ 和括号。每行最多 240 字符，共 200 行。显示约 12 位有效数字。','Supports + − × ÷ / * ^ and parentheses. Up to 200 lines of 240 characters. Results show about 12 significant digits.'),
      sample:{lines:'(35 + 18) × 2\n7.5 ^ 2\n1.25e3 / 50'},
      run({lines}){
        const expressions=lines.trim().split(/\r?\n/);
        if(!lines.trim()||expressions.length>200) throw Error(t('请输入 1 至 200 行算式。','Enter 1 to 200 lines.'));
        let sum=0;
        const rows=expressions.map((line,i)=>{
          const label=t('第 ','Line ')+(i+1)+t(' 行，',' · ');
          const value=evaluate(line,label+t('请检查算式。','Check the expression.'),label+t('除数不能为零。','Division by zero.'));
          sum+=value;
          return [line,round(value)];
        });
        if(!Number.isFinite(sum))throw Error(inputErr);
        return table([t('算式','Expression'),t('结果','Result')],rows,t('合计 ','Total ')+round(sum));
      }},
    {id:'percentage',category:'math',icon:'percent',title:t('百分比与增减幅','Percentage change'),
      description:t('计算部分占比、前后增长率，或按指定百分比增减。','Find a share, compare two numbers or apply a percentage change.'),
      keywords:'百分数 百分比 增长率 占比 比率 折扣 变化 percentage discount increase decrease',action:calc,
      fields:[select('mode','计算方式','Calculation',[['growth',t('从 A 变到 B，增长率','Change from A to B')],['share',t('A 占 B 的百分比','A as a percentage of B')],['apply',t('A 的 B% 及增减结果','B% of A and adjusted values')]]),num('a','数值 A','Value A',80),num('b','数值 B','Value B',100)],
      sample:{mode:'growth',a:80,b:100},
      run({a,b,mode}){
        if(mode==='apply')return table([t('运算','Operation'),t('结果','Value')],[[b+'%',round(a*b/100)],['A + '+b+'%',round(a*(1+b/100))],['A − '+b+'%',round(a*(1-b/100))]],a+' × '+b+'%');
        if(mode==='share' && b===0 || mode==='growth' && a<=0)throw Error(t('增长率需要正的起始值，占比的分母不能为零。','Growth needs a positive start. Shares require a nonzero denominator.'));
        return {text:mode==='share'?round(a/b*100)+'%':round((b-a)/a*100)+'%',summary:mode==='growth'?t('变化量 ','Difference ')+round(b-a):a+' / '+b};
      }},
    {id:'statistics',category:'math',icon:'chart-column',title:t('数据统计与中位数','Descriptive statistics'),
      description:t('粘贴一列数字，计算平均值、中位数、标准差和百分位数。','Paste numbers for mean, median, standard deviations and percentiles.'),
      keywords:'平均值 分位 P95 方差 极差 数列 平均数 count sum mean average median percentile deviation',action:t('统计','Summarise'),
      fields:[{...lines('数字，用空格、换行或逗号分开','Numbers separated by spaces, newlines or commas'),placeholder:'2, 4, 6, 8, 12'}],
      note:t('百分位使用相邻值线性插值，千位数字请不要加逗号。','Percentiles use linear interpolation. Omit thousands separators.'),
      sample:{lines:'10, 12, 14, 16, 22, 55'},
      run({lines}){
        const data=lines.trim().split(/[\s,，;；]+/).map(v=>number(v,inputErr)).sort((a,b)=>a-b);
        if(data.length>10000||data.some(x=>Math.abs(x)>1e12))throw Error(t('最多一万个数，绝对值不超过 10¹²。','Limit to 10,000 numbers of magnitude at most 10¹².'));
        const n=data.length,total=data.reduce((a,b)=>a+b,0),avg=total/n;
        const ss=data.reduce((s,x)=>s+(x-avg)**2,0);
        const quantile=p=>{const k=p*(n-1),a=data[Math.floor(k)];return round(a+(data[Math.ceil(k)]-a)*(k%1))};
        return table([t('指标','Measure'),t('结果','Value')],[[t('数量','Count'),n],[t('合计','Sum'),round(total)],[t('最小值','Min'),data[0]],[t('最大值','Max'),data[n-1]],[t('平均数','Mean'),round(avg)],[t('中位数','Median'),quantile(.5)],['P90',quantile(.9)],['P95',quantile(.95)],[t('总体标准差','Population standard deviation'),round(Math.sqrt(ss/n))],[t('样本标准差','Sample standard deviation'),n>1?round(Math.sqrt(ss/(n-1))):'—']],n+t(' 个数据点',' data points'));
      }},
    {id:'image-size',category:'math',icon:'scan-line',title:t('宽高比与印刷尺寸','Aspect ratio and print size'),
      description:t('按目标宽度推算高度，再把像素换成厘米和英寸。','Scale to a target width and translate pixels into centimetres and inches.'),
      keywords:'比例 图片大小 分辨率 打印寸照 像素 PPI DPI dimensions pixels print aspect ratio resize',action:calc,
      fields:[num('w','原宽度（px）','Original width (px)',1920,1,1e6,1),num('h','原高度（px）','Original height (px)',1080,1,1e6,1),num('target','目标宽度（px）','Target width (px)',1280,1,1e6,1),num('ppi','每英寸像素 PPI','Pixels per inch',300,1,1e5)],
      sample:{w:1920,h:1080,target:1280,ppi:300},
      run({w,h,target,ppi}){
        const gcd=(x,y)=>y?gcd(y,x%y):x;
        const d=gcd(w,h),newH=Math.round(h*target/w);
        if(newH<1||!Number.isFinite(newH)||ppi<=0)throw Error(inputErr);
        const size=scale=>[target,newH].map(v=>+(v/ppi*scale).toFixed(3)).join(' × ');
        return table([t('单位','Units'),t('目标宽 × 高','Target W × H')],[['px',target+' × '+newH],['cm',size(2.54)],['in',size(1)]],t('原始比例 ','Source ratio ')+w/d+'∶'+h/d);
      }},
    {id:'transfer-time',category:'life',icon:'download',title:t('下载用时与网速','Download time'),
      description:t('区分 Mbps 和 MB/s，估算传大文件、备份或下载要等多久。','Compare Mbps with MB/s and estimate transfer time at a realistic speed.'),
      keywords:'宽带 传输速度 时间计算 上传 download bandwidth transfer minutes internet speed',action:t('估算时间','Estimate time'),
      fields:[num('size','文件大小','File size',2,0.000001,1e6),select('unit','文件单位','File unit',['MB','GB','TB','MiB','GiB','TiB'].map(k=>[k,k]),'GB'),num('rate','速度','Speed',100,.001,1e6),select('speed','速度单位','Speed unit',['Mbps','Gbps','MB/s','MiB/s'].map(k=>[k,k])),num('efficiency','可用速率比例（%）','Throughput efficiency (%)',85,1,100)],
      sample:{size:2,unit:'GB',rate:100,speed:'Mbps',efficiency:80},note:t('按恒定速度估算。若填入实测速率，可将比例设为 100%。','Assumes constant speed. For an observed speed, set efficiency to 100%.'),
      run({size,unit,rate,speed,efficiency}){
        const bytes=rate*({'Mbps':1e6/8,'Gbps':1e9/8,'MB/s':1e6,'MiB/s':1048576})[speed]*efficiency/100;
        const seconds=size*units.data[unit]/bytes;
        if(!Number.isFinite(seconds)||seconds<=0)throw Error(inputErr);
        const rounded=Math.ceil(seconds);
        return {text:Math.floor(rounded/3600)+t(' 小时 ',' h ')+Math.floor(rounded/60)%60+t(' 分 ',' min ')+rounded%60+t(' 秒',' s'),summary:round(bytes/1e6)+' MB/s · '+round(seconds)+' s'};
      }},
    {id:'split-bill',category:'life',icon:'receipt',title:t('多人垫付与均摊','Split a group bill'),
      description:t('输入每个人垫付的金额，按分均摊，列出谁该转给谁。','Enter what each person paid and get a settlement list down to the cent.'),
      keywords:'AA 聚餐 报销 分账 费用计算 AA制 旅行 平分 expense split cost share reimburse',
      fields:[{...lines('每行一人，姓名后留空格再填金额，未垫付填 0','One name and amount per line. Enter 0 if they paid nothing.'),placeholder:'A 45.80\nB 0\nC 12'}],
      note:t('使用同一种货币，按两位小数计算。均分后剩余的几分按输入顺序每人多分担一分。','Use one currency and two decimal places. Any remaining cents go to the first participants in order.'),
      sample:{lines:t('小李 130.25\n小王 50\n小周 0','Lee 130.25\nRobin 50\nSam 0')}, action:t('生成转账清单','Settle up'),
      run({lines}){
        const names=new Set();
        const rows=lines.trim().split(/\r?\n/).map((line,i)=>{
          const m=/^(.+?)\s+(\d{1,9})(?:\.(\d{1,2}))?$/.exec(line.trim());
          if(!m||names.has(m[1]))throw Error(t('姓名需唯一，金额保留到分。请检查第 ','Use unique names and up to two decimals. Check line ')+(i+1)+t(' 行。','.'));
          names.add(m[1]);return {name:m[1],paid:100*(+m[2])+Number((m[3]||'').padEnd(2,'0'))};
        });
        const n=rows.length;
        if(n<2||n>200)throw Error(t('请输入 2 至 200 人。','Use 2 to 200 participants.'));
        const sum=rows.reduce((s,p)=>s+p.paid,0);
        const fmt=n=>(n/100).toFixed(2);
        rows.forEach((p,i)=>{p.share=Math.floor(sum/n)+Number(i<sum%n);p.balance=p.paid-p.share});
        const give=rows.filter(p=>p.balance<0),take=rows.filter(p=>p.balance>0);
        const moves=[];let j=0;
        for(const a of give)while(a.balance<0){
          const b=take[j],amount=Math.min(-a.balance,b.balance);
          moves.push(a.name+' → '+b.name+'   '+fmt(amount));
          a.balance+=amount;b.balance-=amount;
          if(!b.balance)j++;
        }
        return {...table([t('成员','Name'),t('垫付','Paid'),t('应摊','Share')],rows.map(p=>[p.name,fmt(p.paid),fmt(p.share)]),t('合计 ','Total ')+fmt(sum)),text:moves.join('\n')||t('已结清。','Already settled.')};
      }},
    {id:'random-teams',category:'life',icon:'shuffle',title:t('随机分组与抽签','Random teams and draws'),
      description:t('按名单公平打乱，等量分组或不放回抽取指定人数。','Shuffle a roster into balanced teams or draw names without replacement.'),
      keywords:'抽奖 随机点名 排序 分组 抽签 选人 random draw picker raffle teams group',
      action:t('随机抽取','Shuffle'),
      fields:[lines('每行一个名字','One name per line'),select('mode','模式','Mode',[['teams',t('随机分组','Teams')],['draw',t('抽取成员','Draw names')]]),num('count','组数或抽取人数','Teams or winners',2,1,1000,1)],
      sample:{lines:'Mika\nLin\nChen\nRobin\nYuki\nSam',mode:'teams',count:2},
      run({lines,mode,count}){
        const names=lines.split(/\r?\n/).map(n=>n.trim()).filter(Boolean);
        if(names.length>1000||count>names.length||names.length!==new Set(names).size)throw Error(t('请用不重名的名单，最多 1000 人，抽取数或组数不能超过人数。','Use up to 1,000 unique names. Teams or winners cannot outnumber participants.'));
        whole(count,1,names.length,inputErr);
        shuffle(names);
        if(mode==='draw')return {text:names.slice(0,count).join('\n'),name:'draw.txt',summary:count+' / '+names.length};
        const groups=Array.from({length:count},()=>[]);
        names.forEach((name,i)=>groups[i%count].push(name));
        return table([t('小组','Team'),t('人数','Size'),t('成员','Members')],groups.map((members,i)=>[i+1,members.length,members.join(zh?'、':', ')]),names.length+t(' 人',' participants'));
      }},
  ];
}

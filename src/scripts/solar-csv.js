// A deliberately narrow CSV dialect: UTF-8, comma columns, no embedded separators.
// Keys are local quarter-hour starts in a fixed UTC+8 month, never browser-local times.
const headers={
 flow:'time,load_kw,pv_kw,buy,sell,online',
 meter:'time,import_kwh,export_kwh',
 proof:'time,field,value,receipt'
};
const names=headers.flow.split(',');
const priceCols=['buy','sell'];
function labels(zh){
 return (a,b)=>zh?a:b;
}
function fail(msg){throw new Error(msg)}
function rowsOf(text,type,t) {
 if(typeof text!=='string'||text.length>1000000)fail(t('每个文件限 1 MB。','Limit each file to 1 MB.'));
 const lines=text.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
 const split=line=>line.split(',').map(c=>c.trim().replace(/^"([^"]*)"$/,'$1').trim());
 const expected=headers[type];
 if(split(lines.shift()).join(',')!==expected)fail(t('表头应为 ','Expected header ')+expected);
 if(!lines.length||lines.length>4000)fail(t('需要 1 至 4,000 条记录。','Expected 1 to 4,000 records.'));
 const length=expected.split(',').length;
 return lines.map((line,index)=>{
   const parts=split(line);
   if(parts.length!==length)fail(t('列数错误，文件行号 ','Wrong column count on file line ')+(index+2));
   return parts;
 });
}
function readNumber(text,key,stamp,t){
 const n=Number(text);
 const max=priceCols.includes(key)?10000:1000000;
 if(!/^(?:\d+(?:\.\d{1,9})?|\.\d{1,9})$/.test(text)||n>max||key==='online'&&n!==0&&n!==1)
   fail(stamp+' · '+key+t(' 数值无效，请查单位、负数或状态。',' Invalid value. Check units, signs and availability.'));
 return n;
}
function checkClock(rows,t,expectedMonth){
 const month=rows[0][0].slice(0,7);
 if(!/^(?:19|20|21)\d\d-(?:0[1-9]|1[0-2])$/.test(month)||expectedMonth&&month!==expectedMonth)
   fail(t('月份无效或两张表月份不同。','Invalid month or different months.'));
 const start=Date.parse(month+'-01T00:00:00Z');
 const date=new Date(start);
 date.setUTCMonth(date.getUTCMonth()+1);
 const count=(date.getTime()-start)/900000;
 const seen=new Set();
 rows.forEach(([stamp],i)=>{
   if(seen.has(stamp))fail(t('重复时段 ','Duplicate interval ')+stamp);
   seen.add(stamp);
   const expected=new Date(start+900000*i).toISOString().slice(0,16).replace('T',' ');
   if(stamp!==expected)fail(t('请核对缺行、顺序或时区。应为 ','Check gaps, order or zone. Expected ')+expected+t('，实际 ',' · found ')+stamp);
 });
 if(rows.length!==count)fail(month+t(' 需要完整的 ',' requires ')+count+t(' 行，现有 ',' intervals, found ')+rows.length);
 return month;
}
export function readFlow(text,proof='',zh=false){
 const t=labels(zh);
 const raw=rowsOf(text,'flow',t);
 const month=checkClock(raw,t);
 const byStamp=new Map(raw.map(row=>[row[0],row]));
 const patches=[];
 if(proof.trim()){
   for(const [stamp,key,value,receipt] of rowsOf(proof,'proof',t)){
     const row=byStamp.get(stamp),k=names.indexOf(key);
     if(!row||k<=0||!receipt)fail(stamp+t(' 凭证缺少编号或找不到对应时间、字段。',' Unknown timestamp or field, or missing receipt.'));
     if(row[k]!=='')fail(stamp+' · '+key+t(' 已有读数，拒绝覆盖或重复补录。',' Existing reading. Cannot overwrite or patch twice.'));
     readNumber(value,key,stamp,t);
     row[k]=value;
     patches.push({stamp,key,value,receipt});
   }
 }
 const blanks=[];
 const rows=raw.map(([time,...fields])=>{
   const values=fields.map((field,i)=>{
     if(!field){blanks.push({stamp:time,key:names[i+1]});return null}
     return readNumber(field,names[i+1],time,t);
   });
   const [load,pv,buy,sell,online]=values;
   return {time,load,pv,buy,sell,online};
 });
 return {month,rows,blanks,patches};
}
export function readMeter(text,month,zh=false){
 const t=labels(zh);
 const raw=rowsOf(text,'meter',t);
 checkClock(raw,t,month);
 return raw.map(([time,i,e])=>{
   const imported=readNumber(i,'import_kwh',time,t),exported=readNumber(e,'export_kwh',time,t);
   return {time,imported,exported};
 });
}
export function cleanCSV(data){
 if(data.blanks.length)throw new Error('Missing readings');
 return [headers.flow,...data.rows.map(r=>[r.time,r.load,r.pv,r.buy,r.sell,r.online].join(','))].join('\r\n')+'\r\n';
}

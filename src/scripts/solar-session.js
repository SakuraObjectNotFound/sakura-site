import {readFlow,readMeter,cleanCSV} from './solar-csv.js';
import {replay,reconcile,ledgerCSV} from './solar-month.js';

// Each tab owns one session. Keep the full three-scenario ledger off the UI thread.
export function createSession(){
 let data,model,meter;
 return ({action,zh,params,source,proof,includeMeter,unit})=>{
   switch(action){
     case 'flow': {
       data=readFlow(source,proof,zh);
       model=meter=undefined;
       const {month,blanks,patches,rows}=data;
       return {month,blanks,patches,count:rows.length};
     }
     case 'dispatch': {
       model=meter=undefined;
       model=replay(data,params,zh);
       const {base,actual,up}=model;
       // Send only chart columns. These buffers belong to the view, never to
       // the full ledger used for later reconciliation and CSV export.
       const {total,days,series:rows}=actual;
       const series={time:rows.map(r=>r.time),active:Uint8Array.from(rows,r=>r.active)};
       for(const key of ['load','pv','imported','exported','input','output','dc','soc','buy','sell']){
         series[key]=Float64Array.from(rows,r=>r[key]);
       }
       return {actual:{total,days,series},base:{total:base.total},up:{total:up.total}};
     }
     case 'meter': {
       const readings=readMeter(source,data.month,zh);
       const result=reconcile(model,readings,zh);
       // Keep the last exportable readings until the replacement passes both checks.
       meter=readings;
       return {...result,count:readings.length};
     }
     case 'clean': return new TextEncoder().encode(cleanCSV(data));
     case 'ledger': return new TextEncoder().encode(ledgerCSV(model,includeMeter?meter:undefined,unit));
     default: throw Error('Unknown action');
   }
 };
}

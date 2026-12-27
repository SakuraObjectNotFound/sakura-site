import {readFlow,readMeter,cleanCSV} from './solar-csv.js';
import {replay,reconcile,ledgerCSV} from './solar-month.js';

// Each tab owns one session. Keep the full three-scenario ledger off the UI thread.
export function createSession(){
 let data,model,meter;
 return ({action,zh,params,source,proof,includeMeter})=>{
   switch(action){
     case 'flow': {
       model=meter=data=undefined;
       data=readFlow(source,proof,zh);
       const {month,blanks,patches,rows}=data;
       return {month,blanks,patches,count:rows.length};
     }
     case 'dispatch': {
       model=meter=undefined;
       model=replay(data,params,zh);
       const {base,actual,up}=model;
       return {actual,base:{total:base.total},up:{total:up.total}};
     }
     case 'meter': {
       meter=undefined;
       const readings=readMeter(source,data.month,zh);
       const result=reconcile(model,readings,zh);
       meter=readings;
       return {...result,count:readings.length};
     }
     case 'clean': return new TextEncoder().encode(cleanCSV(data));
     case 'ledger': return new TextEncoder().encode(ledgerCSV(model,includeMeter?meter:undefined));
     default: throw Error('Unknown action');
   }
 };
}

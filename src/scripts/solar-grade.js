import {decimal} from './energy-answer.js';
export const targets={
 supply:135,swing:150,cabinet:'C',usable:168,strategy:'store',carry:'last',
 count:2976,gaps:9,off:12.25,input:4842.333333333,output:3922.29,soc:20,peak:448,day:21,time:'18:15',cause:'offline',
 mismatch:0,imports:54197.71,exports:10842.916666667,purchase:44315.7937,credit:2385.44166665,demand:14336,
 baseBill:59745.1825,bill:56266.35203335,cost:953.0061,net:2525.82436665,
 upPeak:361,upDay:11,upNet:5345.17525,demandDelta:2784,shift:65.289351852,conclusion:'replay'
};
export function evaluate(key,value){
 const expected=targets[key];
 const input=String(value??'').trim().normalize('NFKC');
 if(!input)return 'empty';
 if(typeof expected==='string')return input===expected?'ok':'miss';
 const n=decimal(input);
 if(n===null)return 'format';
 const tolerance=Number.isInteger(expected)?1e-8:0.00500001;
 return Math.abs(n-expected)<=tolerance?'ok':'miss';
}

import {decimal} from './energy-answer.js';

// The interval answers stay in time order. Choice indices are zero based.
export const targets={
 storage:[[4,14,14.7],[7,6.5,13.5,1.2],[2,.5,.5,2]],
 'storage-next':[[4,11.5,11.7],[5.5,5,10.5,1.2],[1,1,1,2],[8,8,8.8,0,0]],
 cloud:[[73,72,74],[3,[71,72,73],84,28],[4,[71,72,73,74],108,27],[0]],
 'cloud-next':[[1,21,23,22],[4,[21,22,24],15,5],[5,[21,22,24,25],24,6],[6.4,2]],
 market:[[[50,50,45],[22,22.5,20.5],145,65],[[50,55,40],[22,23.25,21],145,66.25],[1.25,2,1,.5]],
 'market-next':[[[20,30,24,30],[10,13.6,11.6,15],104,50.2],[[20,26,30,28],[10,14.4,15.8,14.4],104,54.6],[4.4,3,2,.6]]
};

const partsOf=raw=>raw.normalize('NFKC').trim().split(/\s*[,、;]\s*|\s+/u);

export function mismatchPositions(id,index,raw){
 const target=targets[id].flat()[index];
 if(!Array.isArray(target))return [];
 const parts=partsOf(raw);
 return target.flatMap((value,i)=>decimal(parts[i]||'')===value?[]:[i+1]);
}
export function checkEntry(raw,target) {
 if(typeof raw!=='string'||!raw.trim())return 'blank';
 const s=raw.normalize('NFKC').trim();
 const parts=Array.isArray(target)?partsOf(s):[s];
 const expected=Array.isArray(target)?target:[target];
 if(parts.length!==expected.length)return 'length';
 const values=parts.map(decimal);
 if(values.includes(null))return 'format';
 return values.every((x,i)=>x===expected[i])?'ok':'review';
}
export function grade(id,values) {
 return targets[id].flat().map((entry,i)=>checkEntry(values[i],entry));
}

import {createSession} from './solar-session.js';

const run=createSession();
self.onmessage=({data})=>{
 try{
   const value=run(data);
   const transfer=value.actual
     ?Object.values(value.actual.series).filter(ArrayBuffer.isView).map(column=>column.buffer)
     :value instanceof Uint8Array?[value.buffer]:[];
   self.postMessage({value},transfer);
 }catch(error){
   self.postMessage({error:error.message});
 }
};

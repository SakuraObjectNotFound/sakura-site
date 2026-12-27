import {createSession} from './solar-session.js';

const run=createSession();
self.onmessage=({data})=>{
 try{
   const value=run(data);
   self.postMessage({value},value instanceof Uint8Array?[value.buffer]:[]);
 }catch(error){
   self.postMessage({error:error.message});
 }
};

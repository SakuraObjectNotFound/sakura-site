import type {GetStaticPaths} from 'astro';
const files=import.meta.glob('../../../data/solar/*.csv',{query:'?raw',import:'default',eager:true});
export const getStaticPaths=(()=>Object.entries(files).map(([path,body])=>({
  params:{file:path.split('/').pop()!.replace('.csv','')},props:{body}
}))) satisfies GetStaticPaths;
export function GET({props}:{props:{body:string}}) {
 return new Response(props.body,{headers:{'Content-Type':'text/csv; charset=utf-8'}});
}

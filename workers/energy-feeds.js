// A separate, read-only public index. No visitor input can add sources or initiate collection.
export const feeds = [
  ['ndrc','https://www.ndrc.gov.cn/xxgk/zcfb/tz/'],
  ['rules','https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/'],
  ['nea','https://www.nea.gov.cn/'],
  ['sam','https://github.com/NatLabRockies/SAM/releases.atom'],
  ['emqx','https://github.com/emqx/emqx/releases.atom'],
  ['influx','https://github.com/influxdata/influxdb/releases.atom'],
];
const key='energy:public:v1';
const interval=6*60*60*1000;
const topic=/电力(?:中长期|现货)?市场|现货市场|交易结算|储能|电化学|电力调度|电价|电网|虚拟电厂|电力交易|电力统计|辅助服务|绿电|绿证|需求响应|电力证书|battery storage|batteries|energy storage|grid-scale|power markets?|electricity (?:market|price|demand)|wholesale electricity|pumped storage/i;
function clean(value){
  return value?.replace(/<[^>]{0,320}>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/[\s\u0000-\u001f]+/g,' ').trim().slice(0,180) || '';
}
export function parseIndex([source,url], body, now){
  const records=new Map();
  let recognized=false;
  function add(href,title,day){
    if(!href || !title || !day)return;
    const date=Date.parse(day);
    if(!Number.isFinite(date)||date<1672531200000||date>now+86400000)return;
    let link;
    try { link=new URL(href,url); } catch { return; }
    if(link.origin!==new URL(url).origin || link.username || link.password)return;
    link.hash='';
    const tech=source==='emqx'||source==='influx';
    recognized=true;
    if(!tech&&source!=='sam'&&!topic.test(title))return;
    const track=tech?'cloud':source==='sam'||/储能|电池|storage|batter/i.test(title)?'storage':'market';
    records.set(link.href,{source,track,href:link.href,title,day:new Date(date).toISOString().slice(0,10)});
  }
  if(source==='emqx'||source==='influx'||source==='sam'){
    const prefix=url.replace(/\.atom$/,'/tag/');
    for(const entry of body.split('<entry>').slice(1,12)){
      const header=entry.slice(0,1600).split('<content')[0];
      const href=header.match(/<link [^>]*href="([^"]+)"/)?.[1];
      if(!href?.startsWith(prefix)||!/^[-\w.+]+$/.test(href.slice(prefix.length)))continue;
      add(href,clean(header.match(/<title>([^<]+)<\/title>/)?.[1]),header.match(/<updated>([^<]+)<\/updated>/)?.[1]);
    }
  }else{
    for(const [,href,raw] of body.matchAll(/<a\b[^>]{0,750}?\bhref=["']([^"']{1,250})["'][^>]{0,750}>([^<]{4,300})<\/a>/gi)){
      const match=source==='nea'?href.match(/(?:^|\/)(20\d{6})\/[0-9a-f]{32}\/c\.html$/):
        href.match(/\/t(20\d{6})_\d+(?:_ext)?\.html$/);
      if(!match)continue;
      const d=match[1];
      add(href,clean(raw),d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6));
    }
  }
  if(!recognized)throw new Error('Source format unavailable');
  return [...records.values()];
}
// Keep validators in KV metadata, separate from the public JSON. Only replay a
// bounded, single entity tag or an HTTP date to the exact URL that supplied it.
const entityTag=value=>typeof value==='string'&&/^(?:W\/)?"[\x21\x23-\x5b\x5d-\x7e]{0,96}"$/.test(value);
const httpDate=value=>typeof value==='string'&&value.length===29&&new Date(value).toUTCString()===value;
async function collect(feed,now,request,previous){
  const headers={Accept:'text/html,application/atom+xml,application/rss+xml,application/xml'};
  if(previous)headers[entityTag(previous)?'If-None-Match':'If-Modified-Since']=previous;
  const response=await request(feed[1],{redirect:'error',signal:AbortSignal.timeout(9000),headers});
  const tag=response.headers.get('ETag'),modified=response.headers.get('Last-Modified');
  const validator=entityTag(tag)?tag:httpDate(modified)?modified:null;
  if(response.status===304&&previous){
    return {records:[],validator:validator||previous};
  }
  if(!response.ok||!response.body)throw new Error('Source unavailable');
  const reader=response.body.getReader();
  const decoder=new TextDecoder();
  let text='',bytes=0;
  for(;;){
    const {value,done}=await reader.read();
    if(done)break;
    bytes+=value.byteLength;
    if(bytes>512*1024){await reader.cancel();throw new Error('Index exceeds limit');}
    text+=decoder.decode(value,{stream:true});
  }
  return {records:parseIndex(feed,text+decoder.decode(),now),validator};
}
const newest=(a,b)=>b.day.localeCompare(a.day)||a.href.localeCompare(b.href);
export async function syncEnergy(kv,now,request=fetch){
  const {value:saved,metadata}=await kv.getWithMetadata(key,'json');
  if(saved&&feeds.every(([id])=>saved.sources?.some(s=>s.id===id))&&now-saved.checkedAt<(saved.sources?.every(s=>s.ok)?interval:3600000))return;
  const previous=feeds.map(([id,url])=>{
    if(!Array.isArray(saved?.items)||!saved.sources?.some(s=>s.id===id&&s.lastSuccess))return null;
    const value=metadata?.[url];
    return entityTag(value)||httpDate(value)?value:null;
  });
  const results=await Promise.allSettled(feeds.map((feed,i)=>collect(feed,now,request,previous[i])));
  const items=new Map((saved?.items||[]).map(r=>[r.href,r]));
  const validators={};
  const sources=results.map((result,i)=>{
    const [id,url]=feeds[i],ok=result.status==='fulfilled';
    if(ok)for(const record of result.value.records)items.set(record.href,record);
    const validator=ok?result.value.validator:previous[i];
    if(validator)validators[url]=validator;
    return {id,ok,lastSuccess:ok?now:saved?.sources?.find(s=>s.id===id)?.lastSuccess||null};
  });
  const all=[...items.values()].sort(newest);
  const keep=feeds.flatMap(([id])=>all.filter(i=>i.source===id).slice(0,12));
  await kv.put(key,JSON.stringify({checkedAt:now,sources,items:keep.sort(newest)}),{metadata:validators});
}
export async function energyIndex(request,kv){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  const saved=await kv.get(key);
  return new Response(request.method==='HEAD'?null:saved||'{"checkedAt":null,"sources":[],"items":[]}',{
    headers:{'content-type':'application/json;charset=utf-8','cache-control':'public,max-age=120','x-content-type-options':'nosniff'}
  });
}

// One fixed feed per 15-minute slot. Keep reader requests separate from collection.
export const feeds = [
  ['OpenAI', 'https://openai.com/news/rss.xml', '研究'],
  ['Gemini', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/rss/', '模型'],
  ['DeepMind', 'https://deepmind.google/blog/rss.xml', '研究'],
  ['Hugging Face', 'https://huggingface.co/blog/feed.xml', '实训'],
  ['Google AI', 'https://blog.google/innovation-and-ai/technology/ai/rss/', '应用'],
  ['Spring AI', 'https://github.com/spring-projects/spring-ai/releases.atom', 'Java'],
  ['LangChain4j', 'https://github.com/langchain4j/langchain4j/releases.atom', 'Java'],
  ['MCP', 'https://github.com/modelcontextprotocol/modelcontextprotocol/releases.atom', 'MCP'],
  ['Codex', 'https://github.com/openai/codex/releases.atom', '编程助手'],
  ['Claude Code', 'https://github.com/anthropics/claude-code/releases.atom', '编程助手'],
  ['Inside Java', 'https://inside.java/feed.xml', 'Java'],
  ['Gemini CLI', 'https://github.com/google-gemini/gemini-cli/releases.atom', '编程助手'],
].map(([name,url,topic])=>({name,url,topic}));
export const inboxKey = 'inbox:v1';
const day = 86400000;
const lifetime = 60*day;
const bare = url => url.split(/[?#]/,1)[0].replace(/\/+$/, '');
const knownMirrors = new Map([
  ['https://deepmind.google/blog/lyria-4-evolving-music-generation-into-co-production',
   'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4'],
  ['https://deepmind.google/blog/how-gemini-4-is-helping-scientists-accelerate-their-research',
   'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science'],
  ['https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio',
   'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1'],
  ['https://deepmind.google/blog/nano-banana-3-brings-precise-creative-control-to-your-images',
   'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3'],
  ['https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research',
   'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma'],
  ['https://deepmind.google/blog/introducing-gemini-4-live-and-gemini-4-live-translate',
   'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate'],
  ['https://deepmind.google/blog/introducing-gemini-4-hydrogen',
   'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen'],
  ['https://deepmind.google/blog/gemini-4-carbon-is-now-available',
   'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available'],
  ['https://deepmind.google/blog/gemini-omni-12-flash-fast-and-cost-effective-with-longer-clips',
   'https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash'],
  ['https://deepmind.google/blog/gemini-4-carbon-our-next-frontier-model',
   'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon']
]);
const storyUrl = url => knownMirrors.get(bare(url)) || bare(url);
const covered = new Set([
  'https://github.com/anthropics/claude-code/releases/tag/v2.1.358',
  'https://github.com/openai/codex/releases/tag/rust-v0.180.0',
  'https://openai.com/index/surprising-agent-behavior-in-eim1',
  'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/',
  'https://github.com/anthropics/claude-code/releases/tag/v2.1.354',
  'https://huggingface.co/blog/LiquidAI/lfm3-dflash2',
  'https://github.com/anthropics/claude-code/releases/tag/v2.1.353',
  'https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0-RC2',
  'https://github.com/spring-projects/spring-ai/releases/tag/v2.0.2',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.11.13',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.19.6',
  'https://inside.java/2026/12/03/irreducibility-in-jit/',
  'https://huggingface.co/blog/token-pooling',
  'https://huggingface.co/blog/moe-expert-streaming',
  'https://huggingface.co/blog/amazon/higher-order-pruning-experts',
  'https://huggingface.co/blog/allenai/molmo3-vllm',
  'https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast',
  'https://github.com/google-gemini/gemini-cli/releases/tag/v0.74.0',
  'https://huggingface.co/blog/transformers-mic',
  'https://huggingface.co/blog/torch-neuronx-model-support',
  'https://huggingface.co/blog/microsoft/thinkingbox-training',
  'https://huggingface.co/blog/harness-adapters-at-scale',
  'https://huggingface.co/blog/qwen4-harness-adapters',
  'https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2',
  'https://huggingface.co/blog/ibm-granite/granite-switch-4-1-1',
  'https://huggingface.co/blog/ibm-research/rad-tfm',
  'https://huggingface.co/blog/Dharma-AI/dharma-field-extractor',
  'https://huggingface.co/blog/nvidia/nemotron-transcribe-arabic-prompts',
  'https://huggingface.co/blog/open-asr-leaderboard-liva',
  'https://huggingface.co/blog/ibm-research/palette-deck-building',
  'https://openai.com/business/customer-stories/leave-a-nest',
  'https://openai.com/business/customer-stories/momentic',
  'https://openai.com/business/customer-stories/coderabbit-design-production-codex',
  'https://openai.com/business/customer-stories/ifood',
  'https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/',
  'https://openai.com/index/voyager',
  'https://openai.com/index/gpt-ada-physics',
  'https://openai.com/index/next-generation-game-development',
  'https://inside.java/2026/12/21/beyond-java-vector-api/',
  'https://huggingface.co/blog/Dharma-AI/predicting-fine-tuning-time',
  'https://huggingface.co/blog/agentic-evals',
  'https://inside.java/2026/11/30/quality-heads-up/',
  'https://inside.java/2026/12/10/devoxxbelgium-big-runtimes-efficient-program/',
  'https://inside.java/2026/12/14/training-java-ahead-of-time-updates/',
  'https://github.com/spring-projects/spring-ai/releases/tag/v2.0.4',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.19.8',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.11.14',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.19.7',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.24.1',
  'https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0',
  'https://huggingface.co/blog/hf-s3ream',
  'https://huggingface.co/blog/phonon-small',
  'https://huggingface.co/blog/phonon-15-languages',
  'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/',
  'https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual',
  'https://huggingface.co/blog/agent-evals-on-the-hub',
  'https://huggingface.co/blog/training-swarms-part-2',
  'https://huggingface.co/blog/training-swarms',
  'https://openai.com/business/customer-stories/qodo',
  'https://openai.com/business/customer-stories/meesho-code-review-codex',
  'https://huggingface.co/blog/ggml-org/llamacpp-amd-bench',
  'https://huggingface.co/blog/inkling-2-mini-inference-hillclimb',
  'https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models',
  'https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/',
  'https://github.com/openai/codex/releases/tag/rust-v0.179.0',
  'https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/',
  'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
  'https://blog.google/products-and-platforms/products/search/nano-banana-3-search/',
  'https://openai.com/index/how-much-water-and-electricity-does-ai-use',
  'https://deepmind.google/blog/introducing-gemini-helium/',
  'https://deepmind.google/blog/gemini-decision-2/',
  'https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/',
  'https://openai.com/index/human-oversight-of-ai-research',
  'https://openai.com/index/introducing-gpt-live-1-2',
  'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/',
  'https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/',
  'https://huggingface.co/blog/recall-eval',
  'https://huggingface.co/blog/voice-code-bench',
  'https://openai.com/index/introducing-gpt-6-3-astra',
  'https://github.com/spring-projects/spring-ai/releases/tag/v2.1.1',
  'https://inside.java/2026/12/08/quality-heads-up/',
  'https://inside.java/2026/12/04/jep548-target-jdk28/',
  'https://huggingface.co/blog/tokenizers-v1-release',
  'https://openai.com/index/how-we-built-intelligent-ui',
  'https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model/',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.25.0',
  'https://inside.java/2026/12/09/quality-heads-up/',
  'https://github.com/spring-projects/spring-ai/releases/tag/v2.0.3',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.24.0',
  'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/',
  'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/',
  'https://blog.google/products-and-platforms/products/search/new-years-resolutions-tips-2027/',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.25.1',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.19.9',
  'https://github.com/langchain4j/langchain4j/releases/tag/1.11.16',
].map(storyUrl));

// Small multinomial Naive Bayes classifier trained on hand-labelled phrases.
// Feed topic breaks ties. No model API, private prompts or access to publishing.
const examples = {
  '研究': 'research reasoning oversight science evaluation safety benchmark evaluating agents safety research paper researchers alignment interpretability experiments measuring',
  '模型': 'introducing model gemini release gpt preview models audio introducing gemma voice open weights model qwen image video live embedding',
  '实训': 'how to build tutorial guide training inference prompt deploying how fine tuning prompting optimization faster quantization serving using building',
  '应用': 'customers business education students product using search android workspace teams teachers company tools enterprise everyday work app',
  '编程助手': 'coding assistant code agent codex claude developers github coding cli terminal harness editor sdk',
  'Java': 'java jdk spring jvm langchain4j java openjdk graalvm runtimes',
  'MCP': 'model context protocol mcp mcp servers tools connectors',
};
const tokens = text => text.toLowerCase().match(/[a-z][a-z0-9]+/g) || [];
const vocab = new Set();
const classes = Object.entries(examples).map(([name,phrase])=>{
  const counts = new Map(), words = tokens(phrase);
  for (const w of words) {
    vocab.add(w);
    counts.set(w,(counts.get(w)||0)+1);
  }
  return {name,counts,n:words.length};
});
function classify(text,topic) {
  const words = tokens(text).filter(w=>vocab.has(w));
  let best=-Infinity, choice=topic;
  for (const c of classes) {
    let score = c.name===topic ? 0.5 : 0;
    for (const word of words) score += Math.log((1+(c.counts.get(word)||0))/(c.n+vocab.size));
    if (score>best) { best=score; choice=c.name; }
  }
  return choice;
}

function clean(s='') {
  const entities = {amp:'&',apos:"'",quot:'"',lt:'<',gt:'>',nbsp:' '};
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]*>/g,' ')
    .replace(/&(amp|apos|quot|lt|gt|nbsp|#\d{1,7}|#x[\da-f]{1,6});/gi,(_,entity)=>{
      if (entity[0]!=='#') return entities[entity.toLowerCase()] || '';
      const code = entity[1].toLowerCase()==='x' ? parseInt(entity.slice(2),16) : Number(entity.slice(1));
      return code>0 && code<=0x10ffff ? String.fromCodePoint(code) : '';
    }).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim();
}

function canonical(link,base) {
  try {
    const u = new URL(link);
    if (u.origin!==base.origin || u.protocol!=='https:' || u.username || u.password ||
        u.pathname==='/' || u.href.length>700) return;
    if (u.hostname==='github.com' && !u.pathname.startsWith(base.pathname.replace(/\.atom$/,'/tag/'))) return;
    // All supported feeds use path-based permalinks.
    return u.origin+u.pathname;
  } catch { return; }
}

// Only RSS/Atom metadata from our allowlist. No DTD, description or full text.
export function headlines(xml,feed,now) {
  if (xml.length>2000000 || !/<(?:rss|feed)\b/i.test(xml) || /<!DOCTYPE/i.test(xml)) throw Error('format');
  const base = new URL(feed.url);
  const release = base.hostname==='github.com';
  const records = [];
  let parsed=0, valid=0;
  for (const match of xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    if (++parsed>100) break;
    const item = match[2].replace(/<(description|content|summary)\b[^>]*?(?:\/>|>[\s\S]*?<\/\1>)/gi,'');
    const title = clean(item.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
    const link = clean(item.match(/<link\s+[^>]*?\bhref=["']([^"']+)["']/i)?.[1] ??
                       item.match(/<link\b[^>]*>([^<]+)<\/link>/i)?.[1]);
    const url = canonical(link,base);
    const published = item.match(/<(?:pubDate|published)>([^<]+)</i)?.[1];
    const date = Date.parse(published || item.match(/<updated>([^<]+)</i)?.[1]);
    if (!url || !title || title.length>280 || !Number.isFinite(date) || date>now) continue;
    valid++;
    if (date<now-lifetime || (release && /(?:alpha|nightly|canary|snapshot)/i.test(title))) continue;
    records.push({title,url,date,updatedOnly:!published,source:feed.name,
      topic:release ? feed.topic : classify(title,feed.topic), collected:now});
  }
  if (!valid) throw Error('metadata');
  return records;
}

const signature = item => (item.url.startsWith('https://github.com/') ? item.source+' '+item.title : item.title)
  .normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g,' ').trim();
const identity = (item,mirrors) => storyUrl(mirrors[item.url]?.url || item.url);

export function merge(previous,incoming,now,mirrors={}) {
  const records = new Map(), titles = new Set(), counts = new Map();
  for (const item of [...previous,...incoming]) {
    const key=identity(item,mirrors);
    if (item.date<now-lifetime || covered.has(key) || records.has(key) || titles.has(signature(item))) continue;
    records.set(key,item);
    titles.add(signature(item));
  }
  return [...records.values()].sort((a,b)=>b.date-a.date).filter(item=>{
    const count = (counts.get(item.source)||0)+1;
    counts.set(item.source,count);
    return count<=60;
  }).slice(0,60*feeds.length);
}

// Check only the first redirect. A feed link can never select the host of a second request.
async function refreshMirrors(state,added,now,send) {
  const cache=state.mirrors || {};
  const links=added.map(x=>x.url).filter(url=>url.startsWith('https://deepmind.google/blog/') &&
    !knownMirrors.has(bare(url)) && !covered.has(storyUrl(url)));
  const pending=links.filter(url=>!(cache[url]?.checked>now-7*day))
    .sort((a,b)=>(cache[a]?.checked||0)-(cache[b]?.checked||0)).slice(0,4);
  await Promise.all(pending.map(async url=>{
    const entry={url:cache[url]?.url || url,checked:now};
    try {
      const res=await send(url,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(4000)});
      if ([301,302,303,307,308].includes(res.status)) {
        const target=canonical(res.headers.get('location'),new URL('https://blog.google/'));
        if (target) entry.url=target;
      }
    } catch { /* A failed lookup leaves the RSS entry available. */ }
    cache[url]=entry;
  }));
  const keep=new Set([...links,...state.items.map(x=>x.url)]);
  state.mirrors=Object.fromEntries(Object.entries(cache).filter(([url])=>keep.has(url)));
}

export function archiveKey(month) {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? 'archive:v1:'+month : null;
}
const monthOf=now=>new Date(now+8*3600000).toISOString().slice(0,7);

export async function saveInbox(kv,state,added,now) {
  const mirrors=state.mirrors || {};
  const items=merge(state.items,added,now,mirrors);
  const active=new Set(items.map(x=>x.url));
  const removed=state.items.filter(x=>!active.has(x.url));
  const months=new Set((state.months||[]).filter(m=>m>=monthOf(now-365*day)));
  if (removed.length) {
    const month=monthOf(now);
    const key=archiveKey(month);
    const stored=await kv.get(key,'json');
    const history=new Map((stored?.items || []).map(x=>[x.url,x]));
    const ids=new Set(items.map(x=>identity(x,mirrors)));
    const names=new Set(items.map(signature));
    for (const item of removed) {
      const id=identity(item,mirrors);
      const reason=covered.has(id) ? 'covered' : item.date<now-lifetime ? 'expired' :
        ids.has(id) || names.has(signature(item)) ? 'duplicate' : 'capacity';
      history.set(item.url,{...item,reason,archived:now});
    }
    // Write history first so a failed archive write leaves the original queue intact.
    await kv.put(key,JSON.stringify({items:[...history.values()].sort((a,b)=>b.archived-a.archived)}),
      {expirationTtl:366*86400});
    months.add(month);
  }
  await kv.put(inboxKey,JSON.stringify({...state,items,months:[...months].sort().reverse()}),
    {expirationTtl:61*86400});
}

export async function runCollection(kv,now,send=fetch) {
  const feed=feeds[Math.floor(now/900000)%feeds.length];
  const state=await kv.get(inboxKey,'json') || {items:[],sources:{}};
  const prior=state.sources[feed.name];
  if (prior?.checked>=now) return;
  let added=[],status='ok';
  try {
    const res=await send(feed.url,{redirect:'error',signal:AbortSignal.timeout(14000),
      headers:{Accept:'application/atom+xml, application/rss+xml, application/xml, text/xml',
        'Cache-Control':'no-cache','User-Agent':'objectnotfound-news/1.0 (+https://objectnotfound.top/contact/)'}});
    if (!res.ok || Number(res.headers.get('content-length'))>2000000) throw Error('feed');
    added=headlines(await res.text(),feed,now);
    if (feed.name==='DeepMind') await refreshMirrors(state,added,now,send);
  } catch { status='error'; }
  state.sources[feed.name]={checked:now,status,ok:status==='ok'?now:prior?.ok||null};
  await saveInbox(kv,state,added,now);
}

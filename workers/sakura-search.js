const base = 'https://objectnotfound.top';
const filler = /语义搜索|语义检索|语义相近|类似|相似|相关|双语|跨语言|\b(?:semantic|similar|related|bilingual|search|find|cross-language)\b|请问|帮我|告诉我|请介绍|解释一下|介绍一下|是什么|什么是|是什么意思|如何|是谁写的|谁写的|作者是谁|为什么|有什么|哪些|怎么|的作品|主要内容|说说|本站|站内|网站|文章|最新|最近|更新|\b(?:is|the|what|who|wrote|a|an|and|are|of|to|in|do|does|how|why|on|this|site|newest|latest|about|explain|articles?)\b/gi;
const recent = /最新|最近|今天|新闻|版本|动态|\b(latest|recent|newest|today|news|release|version)\b/i;
export function needsFeeds(q) {
  return recent.test(q) && !/本站|站内|本网站|on this site/i.test(q);
}
function tokens(q) {
  const words = new Set();
  for (const word of q.toLowerCase().normalize('NFKC').replace(filler, ' ').match(/[a-z0-9][a-z0-9+#.-]*|[\u3400-\u9fff]{2,}/g) || []) {
    if (/^[a-z0-9]/.test(word)) words.add(word.replace(/\.$/, ''));
    else for (let i=0; i<word.length-1; i++) words.add(word.slice(i,i+2));
  }
  return [...words].slice(0,10);
}

export function rank(catalog, q, limit = 3) {
  const words = tokens(q);
  const latest = recent.test(q);
  if (!words.length && !latest) return [];
  const hits = [];
  const lower = q.toLowerCase();
  for (let i=0; i<catalog.length; i++) {
    const [href,title,date,summary] = catalog[i];
    if (latest && !date) continue;
    const heading = title.toLowerCase();
    const topic = heading + ' ' + href;
    const content = summary.toLowerCase();
    let matches = 0, weight = 0;
    for (const word of words) {
      if (topic.includes(word)) { matches++; weight += 5; }
      else if (content.includes(word)) { matches++; weight += 2; }
    }
    const exact = heading.length > 1 && lower.includes(heading);
    if (!exact && matches < Math.ceil(words.length * 0.45)) continue;
    const score = weight + (exact ? 20 : 0) + (summary ? 3 : 0);
    hits.push({score,date,i});
  }
  hits.sort((a,b) => (latest ? b.date.localeCompare(a.date) : 0) || b.score - a.score || a.i - b.i);
  return hits.slice(0,limit).map(h => h.i);
}

async function read(assets, lang, name) {
  const res = await assets.fetch(base + '/sakura-data/' + lang + '/' + name + '.json');
  if (!res.ok) throw Error('index');
  return res.json();
}

export async function findSources(assets, lang, q) {
  if (!assets || needsFeeds(q)) return [];
  const catalog = await read(assets, lang, 'catalog');
  const parts = new Map();
  const words = tokens(q);
  return Promise.all(rank(catalog, q, 6).map(async i => {
    const key = Math.floor(i / 32);
    if (!parts.has(key)) parts.set(key, read(assets, lang, key));
    const {title,href,date,text} = (await parts.get(key))[i % 32];
    if (catalog[i][0] !== href || !/^\/(?:zh\/)?(?:blog|reading)\//.test(href)) throw Error('index mismatch');
    let best = 0, start = 0;
    const body = text.toLowerCase();
    for (let p=0; p<body.length; p+=160) {
      const region = body.slice(p,p+330);
      const score = words.filter(t => region.includes(t)).length;
      if (score > best) { best = score; start = p; }
    }
    const excerpt = start > 220 ? text.slice(0,110) + ' … ' + text.slice(start-50,start+960) : text;
    return {title,date,text:excerpt,url:base+href,publisher:'Sakura',checked:''};
  }));
}

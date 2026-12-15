// Fixed public lookups only. Never send cookies, request headers, or the full question.
// Remove conversational wrappers for matching only. Callers keep the original text
// for the answer, evidence lookup, attachment processing and redacted classifier.
const greeting = /^(?:你好|您好|嗨|hello\b|hi\b|hey\b)(?=[,\s!。:、]|请|能|可以|帮|麻烦)[,\s!。:、]*/i;
const polite = /^(?:麻烦你?|请问|请你|请(?!假)|可不可以|可以|能不能|能否|能(?=帮|告诉)|帮我|帮忙|给我|我?想请你|我?想知道|我想让你|请教一下|告诉我|(?:please|(?:can|could|would) you|tell me)\b)[,\s:、]*/i;
export function commandText(raw) {
  const text=raw.normalize('NFKC').trim();
  let q=text.replace(greeting,'');
  // Bound work on repeated prefixes and keep standalone greetings intact.
  for (let i=0;i<8;i++) {
    const next=q.replace(polite,'');
    if (next===q || !next) break;
    q=next;
  }
  return q || text;
}

export const translationRequest = /^(?:翻译|中译英|英译中|英翻中|中翻英)(?!工具|软件|模型|技术|系统|原理|功能|是|的)|翻译(?:成|为|一下|以下|下列|这|下面)|译[成为]|翻成|转[成为](?:英|中|日|法|德|韩|西班牙)(?:语|文)|(?:用(?:英|中|日|法|德|韩)(?:语|文)(?:怎么说|说|表达)|(?:英|中|日|法|德|韩)(?:语|文)怎么说)(?!的语法)|^what is [“"'].{1,140}[”"'] in \w+|\b(?:how|what).{0,35}\bsay\b.{0,80}\bin \w+|give me the \w+ for |^(?:translate\b|translation (?:of|for)\b)|\binto (?:chinese|english|japanese|french|german)\b/i;
export const composing = /(?:(?<!转)写|拟|起草|创作|编(?!程|译)|生成一?[篇段封份])[^。!?\n]{0,56}(?:文章|诗|故事|文案|邮件|简历|标题|小说|通知|评论|回复|总结|大纲|祝福|科普|封信|演讲稿|提示词|文字|教程)|提示词(?:[。!?,:]|$)|\bturn this into .{0,24}\b(?:email|letter|poem)\b|\b(?:write|compose|draft)\b.{0,24}\b(?:article|story|email|poem|essay|post|letter|prompt)\b/i;
const writing = /润色|改写|写一|写个|创作|造句|写代码|解释这段|\b(translate|rewrite|compose|paraphrase|proofread|summari[sz]e|write|draft)\b/i;
export const programRequest = /^(?:编写|写|开发|实现|生成|做|用.{0,20}写)(?!一?[篇封])[^。!?\n]{0,48}(?:函数|程序(?!员)|脚本|代码|插件|接口)|^(?:write|build|implement|create)\b(?! (?:a |an )?(?:story|article|email|essay|post|letter|poem)\b).{0,50}\b(?:script|program|function|class|plugin|code)\b/i;
const codeRequest = /(?:用|使用|通过|编写|写).{0,16}(?:代码|函数|脚本|正则|python|javascript|java\b|typescript|sql\b|shell)|(?:调用|编写|实现|开发|调试).{0,14}(?:API|接口|程序)|\b(?:code|script|function|using python)\b/i;
const supplied = /以下|下面|下列|这段|这句|the following|this (?:sentence|text|passage|news excerpt|excerpt)/i;
const summary = /总结|概括|汇总|梳理|summari[sz]e|recap/i;
const library = /语义(?:搜索|检索)|相似文章|类似文章|相关文章|\b(?:semantic search|similar articles|related articles)\b/i;
const site = /本站|本网站|这个网站|站内|本博客|这个站|贵站|本篇|阅读室|这篇文章|站长|博主|objectnotfound|\b(?:this (?:site|website|blog|article)|your website|on the site|reading room|site owner|webmaster)\b/i;
const current = /最新|最近|近期|目前|当前|今天|今日|实时|刚刚|明天|昨天|新闻|行情|股价|汇率|比分|\b(today|now|current|currently|latest|tomorrow|news|yesterday|live|stock price|exchange rate)\b/i;

export function intent(q) {
  const local=site.test(q) || library.test(q);
  // A source request can name a language, a programming tool or a media task.
  if (/^(?:在?站内|本站|本网站|查|搜|找|推荐|检索|浏览|列出|有哪些|find\b|search\b|list\b|show me\b)/i.test(q)
      && (local || /文章|教程|博客|随笔|小说|散文|\b(?:articles?|posts?|guides?)\b/i.test(q))) return 'site';
  if (summary.test(q) && !supplied.test(q)) {
    if (local) return 'site';
    if (current.test(q)) return 'live';
  }
  if (translationRequest.test(q) || composing.test(q) || programRequest.test(q) || codeRequest.test(q) ||
      writing.test(q) || (summary.test(q) && supplied.test(q)) || /拼音|这几个字|这个词|的语法/.test(q)) return 'general';
  if (local) return 'site';
  if (current.test(q)) return 'live';
  return q.length > 100 || /^(?:你好|嗨|谢谢|早上好|hello\b|hi\b|hey\b)[!.? ]*$/i.test(q) ? 'general' : 'search';
}

function result(answer, provider, source) {
  return {available:true,answer,provider,kind:provider,sources:source ? [source] : []};
}
const example = zh => zh ? '请带上城市再问，例如「深圳今天天气怎么样」或「明天北京会下雨吗？」。'
  : 'Include a city, for example “Weather in Tokyo today” or “Will it rain in London tomorrow?”';

function weatherQuery(q) {
  const s = q.replace(/^(?:查一下|查一查|查查|查询|看看|看一下|我想查|查|check\b|look up\b)\s*/i,'')
    .replace(/[?!。，,.]+$/g,'').trim().replace(/(?:吧|呀|呢)$/,'');
  if (!/天气|气温|下雨|下雪|降雨|带伞|几度|\b(weather|forecast|temperature|rain|snow)\b/i.test(s)) return;
  if (/天气预报原理|天气系统|天气模型|怎么看|新闻|技术|文章|教程|查询方式|对比|比较|区别|为何|为什么|拼音|气候|算法|报错|接口|函数|脚本|可视化|使用方法|怎么形成|有何区别|是什么意思|如何预测|什么是|API|代码|原理|\b(why|explain|code|algorithm|meaning|compare|difference|weather model|climate|news|articles?|guides?|tutorial|how to)\b/i.test(s)) return;
  if (/下周|昨天|上周|本周|后天之后|周[一二三四五六日天]|未来|\b(week|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(s)) return {unsupported:true};
  const day = /后天|day after tomorrow/i.test(s) ? 2 : /明天|明日|tomorrow/i.test(s) ? 1 : 0;
  const cleaned = s.replace(/今天|今日|现在|当前|明天|明日|后天|今晚|早上|上午|下午|晚上|的|\s+/g,'')
    .replace(/^(?:我在|在)/,'').replace(/^天气(?:预报)?[:，,]([\u3400-\u9fff]{2,10})$/,'$1天气');
  const cn = cleaned.match(/^([\u3400-\u9fff]{0,10}?)(?:天气(?:预报)?|气温|(?:会不会|会|是否会|有没有|有|要)?(?:下雨|下雪|降雨)|(?:需要|要不要|需不需要|要)?带伞|(?:多少|有)?几度)(?:怎么样|如何|怎样|情况|咋样|多少度?|有多高|好不好|好吗|呢|吗|啊|呀|会下雨吗|下雨吗|预报|几度|冷不冷|热不热|要带伞吗)?$/);
  const en = s.replace(/\b(?:the day after tomorrow|day after tomorrow|tomorrow|today|tonight|right now|now|current)\b/gi,' ').replace(/\s+/g,' ').trim();
  const suffix = en.match(/^(?:(?:what(?:'s| is)|how(?:'s| is)|show me|tell me|will it|is it) )?(?:the )?(?:weather(?: forecast)?|forecast|temperature|rain|snow)(?: (?:like |be )?(?:in |for |at )?([a-zA-Z\p{L}.' -]{2,42}))?$/iu);
  const prefix = en.match(/^([\p{L}.' -]{2,42}?) (?:weather|forecast|temperature)$/iu);
  let city = (cn?.[1] || suffix?.[1] || prefix?.[1] || '').trim().replace(/市$/,'');
  if (/[\d@/]|(?:帮|查|想知道|看看|请问|告诉我|这里|当地|我这|附近|本地|我的|咱们|我们|所在|这边|你那|[小社]区|街道|省|路|住址)|\b(here|there|near|me|home|my|like|the|is|in|for|will|what|address)\b/i.test(city)) city='';
  return {city:city.length >= 2 ? city : '',day};
}

async function readAPI(url,send) {
  const response = await send(url.toString(),{redirect:'error',signal:AbortSignal.timeout(4200),
    cf:{cacheEverything:true, cacheTtlByStatus:{
      '200':url.hostname.startsWith('geocoding-') ? 86400 : 600, '300-599':-1,
    }}});
  if (!response.ok) throw Error('weather');
  return response.json();
}
function condition(code,zh) {
  const labels = [[0,'晴','Clear'],[1,'大部晴朗','Mostly clear'],[2,'局部多云','Partly cloudy'],[3,'阴','Overcast'],
    [48,'雾','Fog'],[55,'毛毛雨','Drizzle'],[57,'冻毛毛雨','Freezing drizzle'],[65,'雨','Rain'],[67,'冻雨','Freezing rain'],
    [77,'雪','Snow'],[82,'阵雨','Rain showers'],[86,'阵雪','Snow showers'],[99,'雷暴','Thunderstorms']];
  const row = labels.find(([end])=>code<=end);
  return row?.[zh?1:2] || '';
}

async function forecast({city,day,unsupported},zh,send) {
  const note = text => result(text,'notice');
  if (unsupported) return note(zh?'支持查询今天、明天和后天的天气，请带上城市名。':'Ask for today or either of the next two days, with a city.');
  if (!city) return note(example(zh));
  try {
    const geo = new URL('https://geocoding-api.open-meteo.com/v1/search');
    geo.search = new URLSearchParams({name:city,count:3,format:'json',language:zh?'zh':'en'});
    const place = (await readAPI(geo,send)).results?.[0];
    if (!place || !Number.isFinite(place.latitude) || !Number.isFinite(place.longitude))
      return note(zh?'没找到这个城市，请试试完整市名或英文名。':'City not found. Try its full name.');
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.search = new URLSearchParams({latitude:place.latitude,longitude:place.longitude,timezone:'auto',forecast_days:3,
      current:'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
      daily:'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code'});
    const {current:c,daily:d,utc_offset_seconds:offset} = await readAPI(url,send);
    const stamp = Date.parse(c.time+'Z')-offset*1000;
    const date = d.time[day], low=d.temperature_2m_min[day], high=d.temperature_2m_max[day], pop=d.precipitation_probability_max[day];
    const code=day ? d.weather_code[day] : c.weather_code;
    if (!date || ![stamp,low,high,code,c.temperature_2m,c.apparent_temperature].every(Number.isFinite)
        || Math.abs(Date.now()-stamp)>5400000 || d.time[0]!==c.time.slice(0,10)) throw Error('stale');
    const name = [place.name,place.admin1,place.country].filter((s,i,a)=>s&&a.indexOf(s)===i).join(zh?' · ':', ');
    const temp = condition(code,zh);
    const now = day ? temp : zh ? '当地 '+c.time.slice(11,16)+' '+temp+'，'+c.temperature_2m+'°C，体感 '+c.apparent_temperature+'°C'
      : c.time.slice(11,16)+' local time, '+temp+', '+c.temperature_2m+'°C, feels like '+c.apparent_temperature+'°C';
    const rain = !Number.isFinite(pop) ? '' : (zh?'，最高降水概率 ':' · Max precipitation probability ')+pop+'%';
    return result(name+' · '+date+'\n'+now+(zh?'。全天 ':' · Range ')+low+'–'+high+'°C'+rain,'weather',
      {title:zh?'天气数据与预报':'Weather data and forecast',publisher:'Open-Meteo',url:'https://open-meteo.com/',date,checked:''});
  } catch {
    return note(zh?'暂时取不到最新天气，请稍后重试。':'Fresh weather data is unavailable. Try again later.');
  }
}

export async function directAnswer({question,lang},send=fetch) {
  const zh=lang==='zh';
  const q=commandText(question);
  if (writing.test(q) || translationRequest.test(q) || summary.test(q) || composing.test(q) ||
      codeRequest.test(q) || programRequest.test(q)) return;
  const about = () => ({title:zh?'关于本站':'About this site',publisher:'objectnotfound',
    url:'https://objectnotfound.top/'+(zh?'zh/':'')+'about/',date:'',checked:''});
  if (site.test(q) && !/最新|最近|更新|哪些(?!功能)|相关|查询|搜索|检索|查找|推荐|latest|recent|《|文章|作品|小说|散文|章节|找找|article|book|story|poem|guide|tutorial|find|search|posts?\b/i.test(q)) {
    if (/作者|站长|博主|谁|开发者|创办人|github|author|who|owner|webmaster/i.test(q))
      return result(zh?'本站作者署名为 objectnotfound，GitHub 用户名是 SakuraObjectNotFound。':
        'The site author writes as objectnotfound and uses SakuraObjectNotFound on GitHub.','site',about());
    if (/介绍|干什么|做什么|有什么|哪些功能|\b(what|about|describe)\b/i.test(q))
      return result(zh?'这里是 objectnotfound 的个人网站，包含 Java 与 AI 技术文章、双语阅读室、工具箱、游戏厅和论坛。':
        'This is objectnotfound’s site for Java and AI articles, bilingual reading, tools, games and a forum.','site',about());
  }
  if (/^(?:你是谁|你能做什么|你会什么|who are you|what can you do)[?？。!！]*$/i.test(q))
    return result(zh?'我是 Sakura，可以检索本站、解释问题、写作、翻译、分析代码，也能查天气。启用工具后可上传图片识字或提问、转写音频，或让我画图。':
      'I’m Sakura. I can search this site, explain concepts, write, translate, help with code and check city weather. With tools enabled I can read images, transcribe audio and generate pictures.','site');
  if (site.test(q) || library.test(q)) return;
  if (/^(?:今天(?:是)?(?:几号|多少号|星期几|周几|什么日期|几月几号)|现在几点(?:了)?(?:吗)?|what (?:time|day|date) (?:is it|it is)(?: today)?)[?。!]*$/i.test(q))
    return result(new Intl.DateTimeFormat(zh?'zh-CN':'en-GB',{timeZone:'Asia/Shanghai',dateStyle:'full',timeStyle:'short'}).format(new Date())+(zh?'（北京时间）':' (China Standard Time)'),'clock');
  const weather=weatherQuery(q);
  if (weather) return forecast(weather,zh,send);
}

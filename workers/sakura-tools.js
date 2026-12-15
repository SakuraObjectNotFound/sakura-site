// Fixed public lookups only. Never send cookies, request headers, or the full question.
const writing = /翻译|译成|翻成|中译英|英译中|英翻中|中翻英|用(?:英|中|日|法|德)(?:语|文)(?:怎么说|说|表达)|润色|改写|写一|写个|创作|造句|总结以下|帮我写|帮我编|写代码|解释这段|\b(translate|rewrite|compose|paraphrase|proofread|summari[sz]e|write|draft)\b/i;
const site = /本站|本网站|这个网站|站内|本博客|这个站|贵站|本篇|阅读室|这篇文章|站长|博主|objectnotfound|\b(?:this (?:site|website|blog|article)|your website|on the site|reading room|site owner|webmaster)\b/i;
const current = /最新|最近|近期|目前|当前|今天|今日|实时|刚刚|明天|昨天|新闻|行情|股价|汇率|比分|\b(today|now|current|currently|latest|tomorrow|news|yesterday|live|stock price|exchange rate)\b/i;

export function intent(q) {
  // A request for an article or news summary still needs sources.
  if (/(?:总结|概括|汇总|梳理|summari[sz]e|recap)/i.test(q) && !/以下|下面|the following/i.test(q)) {
    if (site.test(q)) return 'site';
    if (current.test(q)) return 'live';
  }
  if (writing.test(q)) return 'general';
  if (site.test(q) || /语义(?:搜索|检索)|相似文章|类似文章|相关文章|\b(?:semantic search|similar articles|related articles)\b/i.test(q)) return 'site';
  if (current.test(q)) return 'live';
  return q.length > 100 || /^(?:你好|嗨|谢谢|早上好|hello|hi|hey)\b[!.? ]*$/i.test(q) ? 'general' : 'search';
}

function result(answer, provider, source) {
  return {available:true,answer,provider,kind:provider,sources:source ? [source] : []};
}
const example = zh => zh ? '请带上城市再问，例如「深圳今天天气怎么样」或「明天北京会下雨吗？」。'
  : 'Include a city, for example “Weather in Tokyo today” or “Will it rain in London tomorrow?”';

function weatherQuery(q) {
  const s = q.normalize('NFKC').trim().replace(/[?!。！？，,.]+$/g,'').trim();
  if (!/天气|气温|下雨|下雪|降雨|带伞|几度|\b(weather|forecast|temperature|rain|snow)\b/i.test(s)) return;
  if (/天气预报原理|天气系统|天气模型|为什么|怎么形成|有何区别|是什么意思|如何预测|什么是|API|代码|原理|\b(why|explain|code|algorithm|meaning)\b/i.test(s)) return;
  if (/下周|昨天|上周|本周|后天之后|周[一二三四五六日天]|未来|\b(week|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i.test(s)) return {unsupported:true};
  const day = /后天|day after tomorrow/i.test(s) ? 2 : /明天|明日|tomorrow/i.test(s) ? 1 : 0;
  const cleaned = s.replace(/^(?:你好[ ,]*|请问|请帮我|麻烦|帮我|我想知道|查询一下|查询|查一下|查查|看看|查|我在|我想查)+/g,'')
    .replace(/今天|今日|现在|当前|明天|明日|后天|今晚|早上|上午|下午|晚上|的|\s+/g,'');
  const cn = cleaned.match(/^([\u3400-\u9fff]{0,10}?)(?:天气(?:预报)?|气温|(?:会不会|会|是否会|有没有|有|要)?(?:下雨|下雪|降雨)|(?:需要|要不要|要)?带伞|(?:多少|有)?几度)(?:怎么样|如何|怎样|情况|咋样|多少度?|有多高|好不好|好吗|呢|吗|啊|呀|会下雨吗|下雨吗|预报|几度|冷不冷|热不热|要带伞吗)?$/);
  const en = s.replace(/\b(?:the day after tomorrow|day after tomorrow|tomorrow|today|tonight|right now|now|current)\b/gi,' ').replace(/\s+/g,' ').trim();
  const suffix = en.match(/^(?:(?:what(?:'s| is)|how(?:'s| is)|show me|tell me|will it|is it) )?(?:the )?(?:weather(?: forecast)?|forecast|temperature|rain|snow)(?: (?:like |be )?(?:in |for |at )?([a-zA-Z\p{L}.' -]{2,42}))?$/iu);
  const prefix = en.match(/^([\p{L}.' -]{2,42}?) (?:weather|forecast|temperature)$/iu);
  let city = (cn?.[1] || suffix?.[1] || prefix?.[1] || '').trim().replace(/市$/,'');
  if (/[\d@/]|(?:这里|当地|我这|附近|本地|我的|咱们|我们|所在|这边|你那|[小社]区|街道|省|路|住址)|\b(here|there|near|me|home|my|like|the|is|in|for|will|what|address)\b/i.test(city)) city='';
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

export async function directAnswer({question:q,lang},send=fetch) {
  const zh=lang==='zh';
  if (writing.test(q) || /总结|概括|汇总|梳理|recap/i.test(q)) return;
  const about = () => ({title:zh?'关于本站':'About this site',publisher:'objectnotfound',
    url:'https://objectnotfound.top/'+(zh?'zh/':'')+'about/',date:'',checked:''});
  if (site.test(q) && !/《|文章|作品|小说|散文|章节|搜索|找找|article|book|story|poem|guide|tutorial|find|search|posts?\b/i.test(q)) {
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
  if (/^(?:今天(?:是)?(?:几号|多少号|星期几|周几|什么日期|几月几号)|现在几点|what (?:time|day|date) is it(?: today)?)[?？。!！]*$/i.test(q))
    return result(new Intl.DateTimeFormat(zh?'zh-CN':'en-GB',{timeZone:'Asia/Shanghai',dateStyle:'full',timeStyle:'short'}).format(new Date())+(zh?'（北京时间）':' (China Standard Time)'),'clock');
  const weather=weatherQuery(q);
  if (weather) return forecast(weather,zh,send);
}

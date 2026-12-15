import { commandText, composing, programRequest, translationRequest } from './sakura-tools.js';
import { tools, siliconModels, activeTool, redact } from './sakura-models.js';

// These endpoints are internal. The browser may choose a task, never an endpoint or model.
async function call(env,id,path,payload,ms) {
  const model = siliconModels[id] || tools[id];
  const key = env.SAKURA_SILICONFLOW_KEY?.trim();
  if (!key || !model || (!Object.hasOwn(siliconModels,id) && !activeTool(id))) throw Error('unavailable');
  const headers = {Authorization:'Bearer '+key};
  let body;
  if (payload instanceof FormData) {
    payload.set('model',model);
    body = payload;
  } else {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify({...payload,model});
  }
  const response = await fetch('https://api.siliconflow.cn/v1/'+path, {
    method:'POST',redirect:'error',signal:AbortSignal.timeout(ms),headers,body,
  });
  if (!response.ok) throw Object.assign(Error('request'),{status:response.status});
  return response.json();
}

const labels = {A:'chat',B:'translate',C:'write',D:'code',E:'reason',F:'research'};
export async function classifyText(env,question) {
  const messages = [{role:'system',content:
    'Classify the requested action, not the topic of the text. Reply with one letter.\n' +
    'A: explain concepts, facts, recommendations or chat\nB: convert supplied text to another language only\n' +
    'C: create, title, shorten, summarize or edit prose\nD: implement, fix or explain specific code or errors\n' +
    'E: math, logic, comparison, tradeoffs or decisions\nF: find articles, site content, news or recent releases\n' +
    'When unsure choose A.'},{role:'user',content:question}];
  const raw = await call(env,'silicon','chat/completions',{messages,temperature:0,max_tokens:4,enable_thinking:false},3200);
  const name = raw.choices?.[0]?.message?.content?.trim();
  return Object.hasOwn(labels,name) ? labels[name] : null;
}

export function ranker(q) {
  if (/双语|跨语言|中英文|bilingual|cross.language/i.test(q) ||
      (/[\u3400-\u9fff]/.test(q) && /[a-z]{2}/i.test(q))) return 'sfMulti';
  if (/语义|相似|类似|相关|\b(?:semantic|similar|related)\b/i.test(q))
    return /[\u3400-\u9fff]/.test(q) ? 'sfZh' : 'sfEn';
  return 'sfRank';
}

function cosine(x,y) {
  if (!Array.isArray(x) || !x.length || x.length !== y?.length || !x.every(Number.isFinite) ||
      !Array.isArray(y) || !y.every(Number.isFinite)) throw Error('vector');
  const dot = (a,b) => a.reduce((sum,v,i) => sum + v*b[i],0);
  const score = dot(x,y) / Math.sqrt(dot(x,x)*dot(y,y));
  if (!Number.isFinite(score)) throw Error('vector');
  return score;
}

// Reorder existing public matches only. Never trust a provider to supply URLs, text or IDs.
export async function reorder(env,id,q,sources) {
  const query = redact(q).slice(0,220);
  const documents = sources.map(s => redact(s.title+'\n'+s.text).slice(0,220));
  let indices;
  if (id === 'sfRank') {
    const raw = await call(env,id,'rerank',{query,documents,return_documents:false,top_n:Math.min(3,sources.length)},4200);
    indices = raw.results.map(row => row.index);
  } else {
    const input = [query,...documents];
    const raw = await call(env,id,'embeddings',{input,encoding_format:'float'},4200);
    const vectors = raw.data.sort((a,b)=>a.index-b.index);
    if (vectors.length !== input.length || vectors.some((v,i)=>v.index!==i)) throw Error('vector');
    indices = vectors.slice(1).map((v,index)=>({index,score:cosine(vectors[0].embedding,v.embedding)}))
      .sort((a,b)=>b.score-a.score).map(v=>v.index);
  }
  if (indices.length < Math.min(3,sources.length) || new Set(indices).size !== indices.length ||
      indices.some(i=>!Number.isInteger(i) || i<0 || i>=sources.length)) throw Error('rank');
  return indices.slice(0,3).map(i=>sources[i]);
}

const image = /^image\/(?:jpeg|png)$/;
const sound = /^audio\/(?:mpeg|wav|x-wav)$/;
export function readAttachment(file) {
  if (!file || typeof file.type !== 'string' || typeof file.content !== 'string' ||
      (!image.test(file.type) && !sound.test(file.type)) || file.content.length > 2796204 ||
      /[^a-zA-Z0-9+/=]/.test(file.content)) return null;
  let bytes;
  try { bytes = atob(file.content); } catch { return null; }
  if (bytes.length < 12 || bytes.length > 2097152) return null;
  const type = file.type;
  const valid = type === 'image/jpeg' ? bytes.startsWith('\xff\xd8\xff') :
    type === 'image/png' ? bytes.startsWith('\x89PNG\r\n\x1a\n') :
    type === 'audio/mpeg' ? bytes.startsWith('ID3') || (bytes.charCodeAt(0)===255 && (bytes.charCodeAt(1)&224)===224) :
    bytes.startsWith('RIFF') && bytes.slice(8,12)==='WAVE';
  if (!valid) return null;
  if (image.test(type)) return {url:'data:'+type+';base64,'+file.content};
  const mp3 = type === 'audio/mpeg';
  const raw = new Uint8Array(bytes.length);
  for (let i=0;i<bytes.length;i++) raw[i] = bytes.charCodeAt(i);
  return {audio:new Blob([raw],{type:mp3?'audio/mpeg':'audio/wav'}),
    name:mp3?'clip.mp3':'clip.wav'};
}

const extract = /识字|识别.{0,14}(?:字|表格|图中|图片|公式)|提取.{0,14}(?:字|表格|公式)|(?:图|图片|照片|截图|图像).{0,14}(?:转成?文字|转为文本|提取|抄下|读出|写了什么)|图中.{0,6}写|\bocr\b|(?:extract|read|recognize).{0,18}(?:text|words|table|formula)/i;
// Detect only the request. Keep the full style reference and scene in the provider prompt.
const pictureRequest = /^(?:画(?!面|质|家|图软件|画的|法|笔|风|作)|绘制|生成|创作|制作|设计|做)[^。!?\n]{0,160}(?:图像|图片|插图|插画|壁纸|头像|海报|照片|风景画|风景图|封面|配图|漫画|图画|张图|幅图|个图|的图)/;
const directDrawing = /^画(?:一?[幅张只个棵条座朵辆]|出|下)|^(?:draw\b|paint\b|(?:generate|create|make|design)\b.{0,120}\b(?:image|picture|photo|illustration|wallpaper|poster|portrait|avatar|artwork)\b)/i;
const referenceLead = /^(?:参考|参照|根据|按照|仿照|借鉴|基于|结合|模仿|照着|以|用|按|based on\b|in the style of\b|using\b|use\b|inspired by\b)/i;
const textOnly = /代码|函数|脚本|流程图|示意图|架构图|怎么|如何|原理|提示词|提示语|教程|翻译|mermaid|\b(?:code|function|diagram|prompts?|script|python|svg|tutorial|translate|how to|do not|don't)\b/i;
const aboutDrawing = /区别|对比|比较|费用|收费|多少钱|要多久|(?:图片|图像|海报|插画|头像|壁纸|张图|幅图)(?:的)?(?:模型|工具|软件|网站|接口|步骤|方法|描述|文案|费用|价格|要多久|需要|要多少|失败)|\b(?:cost|pricing)\b/i;

function wantsPicture(request) {
  const q = request.replace(/^(?:再|来)\s*/,'');
  if (textOnly.test(q) || aboutDrawing.test(q)) return false;
  if (pictureRequest.test(q) || directDrawing.test(q)) return true;
  // An image verb can follow a reference. Do not search arbitrary prose or quoted examples.
  if (/^(?:我)?想要.{1,120}(?:图片|插画|海报|壁纸|头像|照片)[, ]+(?:请|帮我|给我)*(?:生成|画出来)[。!?]*$/.test(q)) return true;
  if (!referenceLead.test(q)) return false;
  const clause = q.split(/[。!?]/,1)[0];
  const start = clause.search(/生成|绘制|创作|制作|设计|画(?=一?[幅张只个棵条座朵辆]|出|下)|做(?=一?[幅张个])|\b(?:draw|paint|generate|create|make|design)\b/i);
  if (start < 0) return false;
  const source = clause.slice(0,start);
  if (/介绍|讨论|解释|分析|为什么|什么工具|什么软件|哪个模型|有没有|是否|写一|不要|不用|无需|请勿|禁止|不必|别再|别\s*$|[“「『"']\s*$|\b(?:explain|describe|discuss|whether|why|without|never)\b/i.test(source)) return false;
  const command = clause.slice(start);
  return pictureRequest.test(command) || directDrawing.test(command);
}

export function mediaTask(q,action,file) {
  if (action !== 'auto') return action;
  if (file?.audio) return 'transcribe';
  if (file?.url && /翻译|解释|总结|分析|哪个|哪里|为什么|translate|explain|summari[sz]e|which|why|analy[sz]e/i.test(q)) return 'vision';
  if (file?.url) return !q || extract.test(q) || /^(?:表格|公式|文字)$/.test(q) ? 'ocr' : 'vision';
  const request=commandText(q);
  if (composing.test(request) || programRequest.test(request) || translationRequest.test(request)) return '';
  if (wantsPicture(request)) return 'draw';
  // A missing-file prompt should never interrupt a tutorial or a site search.
  if (textOnly.test(request) || /关系|区别|对比|比较|收费|价格|费用|好用吗|是什么意思|工具|模型|本站|站内|文章|不要|请勿|不用|为什么|接口|\b(?:meaning|difference|compare|explain|articles?|software|api)\b/i.test(request)) return '';
  if (/^(?:这|那)?(?:张|幅)?(?:图片?|照片|截图)(?:上|里|中).{0,8}是什么/.test(request)) return 'vision';
  if (/是什么/.test(request)) return '';
  if (/^(?:转写|转录|transcribe\b|(?:把我?|将|我有|整理)?(?:这|那|一)?(?:段|份|个|条)?(?:音频|录音|语音).{0,22}(?:转写|转录|转换?成?文字|转为文本|整理成文字|成文字)|convert\b.{0,36}\b(?:audio|speech|recording)\b.{0,16}\btext\b)/i.test(request)) return 'transcribe';
  if (extract.test(request) && /^(?:提取|识别|读出|图片|图中|截图|(?:把|将|从|对)?(?:这|那|一)?(?:张|幅)?(?:图|照片|截图)|OCR\b|extract\b|recognize\b|read\b)/i.test(request)) return 'ocr';
  if (/^(?:看图|(?:看看|看一下|描述|分析|解读).{0,10}(?:图|照片|相片)|(?:这|那)(?:张|幅)?(?:图|图片|照片|截图).{0,12}(?:什么|几|多少)|describe (?:this|the) (?:picture|image|photo)|what(?:'s| is) in (?:this|the) (?:picture|image|photo))/i.test(request)) return 'vision';
  return '';
}

export function mediaOrder(role,q) {
  if (role === 'draw') return ['sfDraw'];
  if (role === 'transcribe') return /润色|整理|去除口头|流畅|clean up|polish/i.test(q)
    ? ['sfGsr','sfSpeech'] : ['sfSpeech','sfGsr'];
  return role === 'ocr' ? ['sfOCR','sfQwen35'] : ['sfQwen35'];
}

export async function mediaResult(env,id,role,{question,lang},file,ms) {
  const zh = lang === 'zh';
  const q = redact(question);
  if (role === 'draw') {
    const raw = await call(env,id,'images/generations',{prompt:q,image_size:'1024x1024'},ms);
    const url = new URL(raw.images[0].url);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    return {image:url.href,answer:zh?'图片已生成，链接约一小时有效，请及时保存。':'Image ready. Save it within an hour before the link expires.'};
  }
  let answer;
  if (role === 'transcribe') {
    const payload = new FormData();
    payload.set('file',file.audio,file.name);
    answer = (await call(env,id,'audio/transcriptions',payload,ms)).text;
  } else {
    const text = id === 'sfOCR' ? /表格|table/i.test(q) ? 'Table Recognition:' :
      /公式|formula/i.test(q) ? 'Formula Recognition:' : 'OCR:' :
      role === 'ocr' ? 'Transcribe the text in the image verbatim.' :
      q || (zh ? '请用中文描述这张图片。' : 'Describe this image in English.');
    const messages = [{role:'user',content:[{type:'image_url',image_url:{url:file.url}},{type:'text',text}]}];
    const raw = await call(env,id,'chat/completions',{messages,max_tokens:2048,temperature:0,
      ...(id === 'sfQwen35' ? {enable_thinking:false} : {})},ms);
    const choice = raw.choices?.[0];
    if (choice?.finish_reason && choice.finish_reason !== 'stop') return null;
    answer = choice?.message?.content;
  }
  return typeof answer === 'string' && answer.trim() && answer.length <= 24000 && !/<\/?think>/i.test(answer)
    ? {answer:answer.trim()} : null;
}

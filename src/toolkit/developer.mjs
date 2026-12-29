import {checkedJSON,checkDecimal} from './json-values.mjs';
const INPUT_LIMIT = 100_000;
const OUTPUT_LIMIT = 800_000;
const DEPTH = 32;
const NODES = 12_000;

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function validateTree(value, t) {
  let nodes = 0;
  function visit(node, depth) {
    check(++nodes <= NODES && depth <= DEPTH,
      t('最多支持 12,000 个值、32 层嵌套。', 'Use at most 12,000 values and 32 nested levels.'));
    if (typeof node === 'number') {
      check(Number.isFinite(node) && (!Number.isInteger(node) || Number.isSafeInteger(node)),
        t('数值超出安全范围。请给大整数加引号。', 'Number outside the safe range. Quote large integers.'));
    }
    if (node && typeof node === 'object') {
      for (const child of Object.values(node)) visit(child, depth + 1);
    }
  }
  visit(value, 0);
  return value;
}

function parseJson(text, t) {
  try { return validateTree(checkedJSON(text,t),t); }
  catch(error) {
    if (!(error instanceof SyntaxError)) throw error;
    throw new Error(t('JSON 无效。请检查双引号、括号和末尾逗号。', 'Invalid JSON. Check double quotes, brackets and trailing commas.'));
  }
}

const jsonResult = (value, file) => ({text: JSON.stringify(value, null, 2), name: file + '.json'});

async function yamlJson({source, direction}, t) {
  // No dates, custom classes or JavaScript types. Load the parser on demand.
  const {JSON_SCHEMA, load, dump} = await import('js-yaml');
  if (direction === 'yaml') {
    const value = parseJson(source, t);
    return {text: dump(value, {schema: JSON_SCHEMA, noRefs: true, lineWidth: -1}), name: 'data.yaml'};
  }
  const empty = t('请输入一份 YAML 文档。', 'Enter one YAML document.');
  check(source.split(/\r?\n/).some(line=>!/^(?:#.*|---|\.\.\.)?$/.test(line.trim())),empty);
  let value, nodes = 0, precision;
  const offsets=[];
  const tooComplex = new Error(t('请移除 YAML 锚点和别名，并减少层数或条目。', 'Remove YAML anchors and aliases and reduce the number of entries or nested levels.'));
  try {
    value = load(source, {
      schema: JSON_SCHEMA, maxDepth: DEPTH, maxTotalMergeKeys: 0,
      listener(event, state) {
        if(event==='open'){offsets.push(state.position);return}
        const offset=offsets.pop();
        if(state.anchor!=null || ++nodes>2*NODES)throw tooComplex;
        if(state.kind==='scalar'&&typeof state.result==='number'){
          const raw=source.slice(offset,state.position).trim().replaceAll('_','').replace(/^\+/,'');
          if(/^-?[\d.]+(?:e[-+]?\d+)?$/i.test(raw)){
            try{checkDecimal(raw,state.result,t,'')}
            catch(error){
              const line=source.slice(0,offset).split('\n').length;
              precision=new Error(t('第 '+line+' 行 · ','Line '+line+' · ')+error.message);
              throw precision;
            }
          }
        }
      }
    });
  } catch (error) {
    if (error === tooComplex || error === precision) throw error;
    const location = error.mark ? t(' 行列',' Line, column') + ' (' + (error.mark.line + 1) + ', ' + (error.mark.column + 1) + ')' : '';
    throw new Error(t('YAML 解析失败。检查缩进、重复键和文档数量。', 'Invalid YAML. Check indentation, duplicate keys and document count.') + location);
  }
  check(value !== undefined, empty);
  return jsonResult(validateTree(value, t), 'data');
}

function jsonPointer({source, pointer}, t) {
  let value = parseJson(source, t);
  if (pointer.startsWith('#')) {
    try { pointer = decodeURIComponent(pointer.slice(1)); }
    catch { throw new Error(t('片段中的百分号编码无效。', 'Invalid percent encoding in the fragment.')); }
  }
  check(!pointer || pointer.startsWith('/'), t('路径须以 / 或 #/ 开头，留空可读取根节点。', 'Start with / or #/ or leave the pointer empty for the root.'));
  const tokens = pointer.split('/').slice(1);
  check(tokens.length <= DEPTH, t('路径不能超过 32 层。', 'The pointer cannot exceed 32 levels.'));
  for (const [i, token] of tokens.entries()) {
    check(!/~(?![01])/.test(token), t('路径中的 ~ 只能写作 ~0 或 ~1。', 'Escape ~ as ~0 and / as ~1.'));
    const key = token.replaceAll('~1','/').replaceAll('~0','~');
    check(!Array.isArray(value) || /^(?:0|[1-9]\d*)$/.test(key),
      t('数组下标从 0 开始，不能有前导零或负号。', 'Use zero-based array indices without leading zeros or signs.'));
    check(value !== null && typeof value === 'object' && Object.hasOwn(value, key),
      t('未找到路径的第 ' + (i + 1) + ' 段。', 'No match at pointer segment ' + (i + 1) + '.'));
    value = value[key];
  }
  return jsonResult(value, 'selection');
}

function jsonTypes({source, typeName}, t) {
  check(/^[A-Z][a-zA-Z0-9_]{0,63}$/.test(typeName) && !['Array','Record'].includes(typeName),
    t('请用大写字母开头的类型名，限英文字母、数字和下划线，避开 Array 和 Record。', 'Start the name with a capital letter and use letters, digits or underscores. Avoid Array and Record.'));
  function infer(values, level) {
    const primitives = new Set();
    const lists = [], objects = [];
    for (const v of values) {
      if (v === null) primitives.add('null');
      else if (Array.isArray(v)) lists.push(v);
      else if (typeof v === 'object') objects.push(v);
      else primitives.add(typeof v);
    }
    const types = [...primitives];
    if (lists.length) types.push('Array<' + infer(lists.flat(), level) + '>');
    if (objects.length) {
      const fields = new Map();
      for (const row of objects) {
        for (const [key, value] of Object.entries(row)) {
          if (!fields.has(key)) fields.set(key, []);
          fields.get(key).push(value);
        }
      }
      const indent = '  '.repeat(level);
      const members = [...fields].map(([key, samples]) => {
        const optional = samples.length < objects.length ? '?' : '';
        return indent + '  ' + JSON.stringify(key) + optional + ': ' + infer(samples, level + 1) + ';';
      });
      types.push(members.length ? '{\n' + members.join('\n') + '\n' + indent + '}' : 'Record<string, never>');
    }
    return types.join(' | ') || 'unknown';
  }
  const root = parseJson(source, t);
  return {text: 'export type ' + typeName + ' = ' + infer([root], 0) + ';', name: typeName + '.ts'};
}

function urlParts({address, params, replace}, t) {
  const invalid = t('请输入含主机名的完整 HTTP 或 HTTPS 地址，不带登录凭据。', 'Enter an absolute HTTP or HTTPS URL with a host and no credentials.');
  check(/^https?:\/\/[^/\s?#]/i.test(address) && !/[\u0000-\u001f\\]/.test(address), invalid);
  let url;
  try { url = new URL(address); } catch { throw new Error(invalid); }
  check(!url.username && !url.password && url.hostname, invalid);
  if (replace) url.search = '';
  const tooMany = t('查询参数最多 200 项。', 'Use at most 200 query parameters.');
  let count = [...url.searchParams].length;
  check(count <= 200,tooMany);
  for (const line of params.split(/\r?\n/)) {
    if (!line.trim()) continue;
    check(++count <= 200,tooMany);
    const split = line.indexOf('=');
    check(split > 0 && line.slice(0, split).trim(), t('每行输入 名称=值，名称不能为空。', 'Use name=value on each line with a nonempty name.'));
    url.searchParams.append(line.slice(0,split).trim(), line.slice(split+1));
  }
  const entries = [...url.searchParams];
  return {
    text: url.href, name: 'address.txt',
    table: {
      headers: [t('部分','Part'), t('值','Value')],
      rows: [
        [t('协议','Scheme'),url.protocol], [t('主机','Host'),url.host], [t('路径','Path'),url.pathname],
        ...entries.map(([k,v]) => [t('参数','Query') + ' · ' + k, v]),
        [t('片段','Fragment'),url.hash]
      ]
    }
  };
}

function envJson({source, direction}, t) {
  const keyPattern = /^[A-Za-z_][A-Za-z0-9_]*$/;
  if (direction === 'env') {
    const obj = parseJson(source, t);
    check(obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length,
      t('请输入非空的 JSON 对象。','Enter a nonempty JSON object.'));
    const text = Object.entries(obj).map(([key,value])=>{
      check(keyPattern.test(key) && typeof value === 'string', t('只接受合法变量名和字符串值。', 'Each entry needs a valid variable name and a string value.'));
      return key + '=' + JSON.stringify(value);
    }).join('\n');
    return {text, name:'variables.env'};
  }
  const result = Object.create(null);
  for (const [i, raw] of source.split(/\r?\n/).entries()) {
    const line = raw.trim().replace(/^export\s+/, '');
    if (!line || line.startsWith('#')) continue;
    const problem = t('第 ' + (i+1) + ' 行变量名或引号无效。','Invalid name or quoting on line ' + (i+1) + '.');
    const split = line.indexOf('=');
    const key = line.slice(0, split).trim();
    check(split > 0 && keyPattern.test(key), problem);
    check(!Object.hasOwn(result,key), t('第 ' + (i+1) + ' 行变量重复。', 'Duplicate variable on line ' + (i+1) + '.'));
    const field = line.slice(split+1).trim();
    if (/^["']/.test(field)) {
      const match = /^("(?:[^"\\]|\\.)*"|'[^']*')\s*(?:#.*)?$/.exec(field);
      check(match, problem);
      try { result[key] = field[0] === "'" ? match[1].slice(1,-1) : JSON.parse(match[1]); }
      catch { throw new Error(problem); }
    } else {
      const comment = field.search(/(?:^|\s)#/);
      result[key] = (comment < 0 ? field : field.slice(0,comment)).trim();
    }
  }
  check(Object.keys(result).length, t('没有找到变量。', 'No variables found.'));
  return jsonResult(result, 'variables');
}

function xmlJson({source, keepWhitespace}, t) {
  check(!/<!\s*(?:DOCTYPE|ENTITY)\b|<\?xml-stylesheet\b/i.test(source),
    t('请删除 DOCTYPE、实体声明或外部样式表。', 'Remove the DOCTYPE, entity declarations or external stylesheet.'));
  check(typeof DOMParser !== 'undefined', t('请在浏览器中解析 XML。','Use a browser to parse XML.'));
  const doc = new DOMParser().parseFromString(source, 'application/xml');
  check(doc.documentElement && !doc.querySelector('parsererror'),
    t('XML 无效。检查根节点、闭合标签和属性引号。', 'Invalid XML. Check the root, closing tags and quoted attributes.'));
  let count = 0;
  function convert(element, level) {
    check(level <= DEPTH && ++count <= NODES,
      t('XML 最多支持 32 层和 12,000 个元素。','Use at most 32 XML levels and 12,000 elements.'));
    const attributes = Object.fromEntries([...element.attributes].map(attr=>[attr.name,attr.value]));
    const children = [];
    for (const node of element.childNodes) {
      if (node.nodeType === 1) children.push(convert(node,level+1));
      else if (node.nodeType === 4 || (node.nodeType === 3 && (keepWhitespace || node.data.trim()))) children.push(node.data);
    }
    return {name:element.nodeName, attributes, children};
  }
  return jsonResult(convert(doc.documentElement,1),'tree');
}

function numberBase({source, from, to}, t) {
  let raw = source.trim();
  const sign = raw.startsWith('-') ? -1n : 1n;
  raw = raw.replace(/^[+-]/, '');
  if (from === 2) raw = raw.replace(/^0b/i,'');
  if (from === 8) raw = raw.replace(/^0o/i,'');
  if (from === 16) raw = raw.replace(/^0x/i,'');
  check(/^[a-zA-Z0-9]{1,2048}$/.test(raw), t('请用 1 至 2048 位英文字母和数字表示整数。','Enter an integer with 1 to 2048 ASCII letters and digits.'));
  let value = 0n;
  for (const c of raw.toLowerCase()) {
    const digit = '0123456789abcdefghijklmnopqrstuvwxyz'.indexOf(c);
    check(digit < from, t('存在不属于该进制的数字。','A digit is not valid for the input base.'));
    value = value * BigInt(from) + BigInt(digit);
  }
  value *= sign;
  const bases = [...new Set([2,8,10,16,36,to])];
  return {
    text:value.toString(to), name:'base-' + to + '.txt',
    table:{headers:[t('进制','Base'),t('整数','Integer')],rows:bases.map(base=>[base,value.toString(base)])}
  };
}

const escapes = {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
const entities = {
  amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:'\u00a0',copy:'©',reg:'®',trade:'™',
  euro:'€',pound:'£',yen:'¥',cent:'¢',hellip:'…',mdash:'—',ndash:'–',laquo:'\u00ab',raquo:'»'
};

function htmlEntities({source, mode}, t) {
  let text;
  if (mode === 'decode') {
    text = source.replace(/&(#(?:[xX][\da-fA-F]+|\d+)|[a-zA-Z][a-zA-Z0-9]*);/g,(entity, body)=>{
      if (body[0] !== '#') return Object.hasOwn(entities,body) ? entities[body] : entity;
      const hex = body[1].toLowerCase() === 'x';
      const point = parseInt(body.slice(hex ? 2 : 1), hex ? 16 : 10);
      check(point > 0 && point <= 0x10ffff && !(point >= 0xd800 && point <= 0xdfff),
        t('数值实体必须是有效且非零的 Unicode 码点。','Numeric references must be valid nonzero Unicode code points.'));
      return String.fromCodePoint(point);
    });
  } else {
    text = source.replace(mode === 'ascii' ? /[&<>"'\u0080-\u{10ffff}]/gu : /[&<>"']/g,
      c => escapes[c] ?? '&#x' + c.codePointAt(0).toString(16).toUpperCase() + ';');
  }
  return {text,name:'entities.txt'};
}

function fromHex(text,t) {
  check(typeof text==='string' && /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(text), t('颜色须为 #RGB 或 #RRGGBB。','Use #RGB or #RRGGBB for each color.'));
  const digits = text.length===4 ? [...text.slice(1)].map(c=>c+c).join('') : text.slice(1);
  return digits.match(/../g).map(c=>parseInt(c,16));
}
const toHex = rgb=>'#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
const rounded = n=>Number(n.toFixed(2));

function parseColor(text,t) {
  const value = text.trim();
  if (value.startsWith('#')) return fromHex(value,t);
  const problem = t('请输入 #RGB、#RRGGBB、rgb(0, 80, 160) 或 hsl(210, 100%, 31%)。','Use #RGB, #RRGGBB, rgb(0, 80, 160) or hsl(210, 100%, 31%).');
  const match = /^(rgb|hsl)\(([^()]+)\)$/i.exec(value);
  check(match,problem);
  const body = match[2].trim();
  const fields = body.includes(',') ? body.split(',').map(x=>x.trim()) : body.split(/\s+/);
  check(fields.length===3,problem);
  if (match[1].toLowerCase()==='rgb') {
    check(fields.every(n=>/^\d{1,3}$/.test(n)&&Number(n)<=255),t('RGB 通道应为 0 到 255 的整数。','Use whole numbers from 0 to 255 for RGB channels.'));
    return fields.map(Number);
  }
  const [h,s,l] = fields;
  check(/^[+-]?(?:\d{1,6}|\d{0,6}\.\d+)(?:deg)?$/i.test(h) &&
    [s,l].every(p=>/^(?:\d{1,3}|\d{0,3}\.\d+)%$/.test(p)&&parseFloat(p)<=100),problem);
  const hue = ((parseFloat(h)%360)+360)%360;
  const sat = parseFloat(s)/100, light = parseFloat(l)/100;
  const chroma = (1-Math.abs(2*light-1))*sat;
  const x = chroma * (1 - Math.abs((hue/60)%2-1));
  const channels = [[chroma,x,0],[x,chroma,0],[0,chroma,x],[0,x,chroma],[x,0,chroma],[chroma,0,x]];
  // Rounding a half-channel up should not depend on binary floating-point noise.
  return channels[Math.floor(hue/60)].map(c=>Math.round(255*(c + light - chroma/2) + 1e-10));
}

function colorFormats({source},t) {
  const rgb = parseColor(source,t);
  const [r,g,b] = rgb.map(n=>n/255);
  const max = Math.max(r,g,b), min = Math.min(r,g,b), delta = max-min;
  const light = (max+min)/2;
  const saturation = delta===0 ? 0 : delta/(1-Math.abs(2*light-1));
  const sector = delta===0 ? 0 : max===r ? (g-b)/delta : max===g ? 2+(b-r)/delta : 4+(r-g)/delta;
  const hue = rounded((sector*60+360)%360)%360;
  const hex = toHex(rgb);
  const output = [hex, 'rgb(' + rgb.join(', ') + ')', 'hsl(' + hue + ', ' + rounded(saturation*100) + '%, ' + rounded(light*100) + '%)'];
  return {text:output.join('\n'),name:'color.txt',colors:[hex]};
}

function gradient({start,end,middle,withMiddle,angle}) {
  const colors = withMiddle ? [start,middle,end] : [start,end];
  return {
    text:'background: linear-gradient(' + angle + 'deg, ' + colors.join(', ') + ');',
    name:'gradient.css',colors,preview:{kind:'gradient',colors,angle}
  };
}

function shadow({x,y,blur,spread,color,opacity,inset},t) {
  const alpha = opacity/100;
  const lengths = [x,y,blur,spread].map(n=>n+'px').join(' ');
  const rgba = 'rgba(' + fromHex(color,t).join(', ') + ', ' + alpha + ')';
  return {
    text:'box-shadow: ' + (inset?'inset ':'') + lengths + ' ' + rgba + ';',
    name:'shadow.css',colors:[color],preview:{kind:'shadow',x,y,blur,spread,alpha,color,inset}
  };
}

function contrast({fg,bg},t) {
  const luminance = color=>{
    const [r,g,b] = fromHex(color,t).map(n=>{
      const c = n/255;
      return c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4;
    });
    return 0.2126*r + 0.7152*g + 0.0722*b;
  };
  const a = luminance(fg), b = luminance(bg);
  const ratio = (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
  const rows = [
    [t('普通文字 AA','Normal text AA'),4.5], [t('普通文字 AAA','Normal text AAA'),7],
    [t('大号文字 AA','Large text AA'),3], [t('大号文字 AAA','Large text AAA'),4.5]
  ].map(([label,min])=>[label,min+':1',ratio>=min?t('通过','Pass'):t('未通过','Fail')]);
  const summary = fg + ' / ' + bg + ' · ' + ratio.toFixed(3) + ':1';
  return {
    summary,text:[summary,...rows.map(row=>row.join('  '))].join('\n'),name:'contrast.txt',
    colors:[fg,bg],preview:{kind:'contrast',fg,bg},
    table:{headers:[t('文字','Text'),t('最低对比度','Minimum'),t('结果','Result')],rows}
  };
}

/** @returns {import('./types').Tool[]} */
export function tools(zh) {
  const t = (cn,en)=>zh ? cn : en;
  const input = (label,placeholder)=>({key:'source',type:'textarea',label,placeholder,maxLength:INPUT_LIMIT,rows:8,wide:true});
  const field = (key,label,value='',other={})=>({key,type:'text',label,value,maxLength:128,...other});
  const select = (key,label,options)=>({key,type:'select',label,options,value:options[0][0]});
  const direction = options=>select('direction', t('转换方向','Direction'),options);
  const number = (key,label,value,min,max)=>({key,type:'number',label,value,min,max,step:1});
  const flag = (key,label,value=false)=>({key,type:'checkbox',label,value});
  const color = (key,label,value)=>({key,type:'color',label,value});
  const convert = t('转换','Convert');
  const css = t('生成 CSS','Generate CSS');
  const jsonInput = input(t('JSON 数据','JSON data'),'{"items":[{"name":"Tea"}]}');
  const data = {items:[{name:'Tea',price:12},{name:'Coffee',price:16,iced:true}]};
  const sampleJson = JSON.stringify(data,null,2);
  const definitions = [
    {
      id:'yaml-json',category:'convert',icon:'braces',
      title:t('YAML 与 JSON 互转','YAML ↔ JSON'),
      description:t('转换单份配置文件，保留数组、空值和数据类型。','Convert one configuration document with arrays, nulls and typed values.'),
      action:convert,keywords:'yaml yml json config 配置 格式 转换',
      fields:[
        direction([['json','YAML → JSON'],['yaml','JSON → YAML']]),
        input(t('配置内容','Configuration'),'app: demo\nport: 8080')
      ],
      note:t('仅处理 JSON 兼容的数据。YAML 键会转成字符串，注释和排版不会保留。不支持锚点、别名或自定义标签。大整数请加引号。','Use JSON-compatible data. YAML keys become strings. Comments and layout are discarded. Anchors, aliases and custom tags are unsupported. Quote large integers.'),
      sample:{direction:'json',source:'app: demo\nport: 8080\nactive: true\nregions:\n  - east\n  - west\nlimit: null'},
      run:yamlJson
    },
    {
      id:'json-pointer',category:'dev',icon:'search',
      title:t('JSON 路径取值','JSON Pointer lookup'),
      description:t('按 JSON Pointer 路径提取字段、数组元素或整段子树。','Extract a field, array element or subtree by JSON Pointer.'),
      action:t('提取结果','Extract value'),keywords:'json pointer RFC 6901 path 路径 查询 提取 数组',
      fields:[field('pointer',t('路径','Pointer'),'',{optional:true,placeholder:'/items/0/name',maxLength:2048,wide:true}),jsonInput],
      note:t('留空读取根节点。数组从 0 开始，字段名里的 / 写作 ~1，~ 写作 ~0。也接受以 # 开头的 URI 片段。','Leave blank for the root. Arrays start at 0. Escape / as ~1 and ~ as ~0 in field names. URI fragments starting with # also work.'),
      sample:{pointer:'/items/1/name',source:sampleJson},run:jsonPointer
    },
    {
      id:'json-types',category:'dev',icon:'code',
      title:t('JSON 转 TypeScript 类型','JSON to TypeScript'),
      description:t('从样本推断嵌套类型，合并数组中的对象字段，标出可选项。','Infer nested types from a sample and identify optional fields across array entries.'),
      action:t('生成类型','Generate type'),keywords:'typescript TS json type interface 拟合 接口 类型 声明',
      fields:[field('typeName',t('根类型名','Root type name'),'ApiResponse',{maxLength:64}),jsonInput],
      note:t('缺少字段时标记为可选，出现 null 时保留 null，空数组元素用 unknown。样本未覆盖的情况请手动补充。','Missing keys become optional, explicit nulls remain null and empty arrays use unknown. Review cases absent from the sample.'),
      sample:{typeName:'Menu',source:sampleJson},run:jsonTypes
    },
    {
      id:'url-parts',category:'dev',icon:'settings-2',
      title:t('URL 解析与参数构造','URL inspector and builder'),
      description:t('拆解地址，在原链接上添加或替换参数，保留重复键和片段。','Inspect a link and add or replace query parameters, preserving repeated keys and fragments.'),
      action:t('解析并生成地址','Inspect and build'),keywords:'url query parameter link host path fragment hash 链接 地址 路径 参数 域名',
      fields:[
        field('address',t('完整地址','Full URL'),'',{placeholder:'https://example.org/search',maxLength:8192,wide:true}),
        {key:'params',type:'textarea',label:t('新增参数，每行 名称=值','New parameters, one name=value per line'),rows:4,maxLength:8192,optional:true,wide:true,placeholder:'page=2\ntag=A+B'},
        flag('replace',t('先清空原查询参数','Remove existing query parameters first'))
      ],
      note:t('留空参数可直接解析。新增值用原文输入，空格和加号会自动编码。仅本地处理 HTTP / HTTPS 地址，不访问目标网站。','Leave parameters blank to inspect. Enter plain values for automatic encoding of spaces and plus signs. HTTP and HTTPS links are processed locally without visiting the URL.'),
      sample:{address:'https://example.org/search?lang=en#results',params:'q=green tea\ntag=A+B\ntag=new',replace:false},run:urlParts
    },
    {
      id:'env-json',category:'dev',icon:'file-key',
      title:t('.env 与 JSON 互转','.env ↔ JSON'),
      description:t('将逐行环境配置转成字符串字典，也可输出带引号的变量声明。','Convert environment lines to a string dictionary or export quoted assignments.'),
      action:convert,keywords:'environment env dotenv configuration json 环境变量 配置',
      fields:[direction([['json','.env → JSON'],['env','JSON → .env']]),input(t('配置内容','Configuration'),'PORT=8080\nAPP_NAME="Demo"')],
      note:t('请只用非敏感样例。每行一个变量，双引号按 JSON 转义，单引号保留原文。支持行首或空白后的 # 注释，不展开变量或执行命令。','Use nonsensitive examples only. One variable per line. Double quotes use JSON escapes, single quotes are literal. A leading # or whitespace followed by # starts a comment. No expansion or shell execution.'),
      sample:{direction:'json',source:'APP_NAME="Sample App"\nPORT=8080\nexport REGION=east  # demo\nFLAGS=""'},run:envJson
    },
    {
      id:'xml-json',category:'convert',icon:'code-xml',
      title:t('XML 转 JSON 树','XML to JSON tree'),
      description:t('提取元素名、属性和子节点，保留同名元素与混排文字的顺序。','Extract element names, attributes and ordered children, including mixed text and repeated tags.'),
      action:t('解析 XML','Parse XML'),keywords:'xml tag attributes json CDATA tree 标签 属性 层级 解析',
      fields:[input(t('XML 文档','XML document'),'<items><item id="1">Tea</item></items>'),flag('keepWhitespace',t('保留纯空白文本节点','Keep whitespace-only text nodes'))],
      note:t('属性和文本按字符串保存，CDATA 作为文字处理。忽略注释和处理指令，不接受 DTD、实体声明或样式表。','Attributes and text stay strings. CDATA becomes text. Comments and processing instructions are ignored. DTDs, entity declarations and stylesheets are rejected.'),
      sample:{source:'<book lang="en">\n  <title>Tea &amp; Coffee</title>\n  <tag>drink</tag>\n  <tag>menu</tag>\n</book>',keepWhitespace:false},run:xmlJson
    },
    {
      id:'number-base',category:'convert',icon:'binary',
      title:t('整数进制转换','Integer base converter'),
      description:t('在 2 至 36 进制间转换正负整数，同时查看常用进制结果。','Convert signed integers between bases 2 and 36, with common bases side by side.'),
      action:convert,keywords:'radix bigint binary octal decimal hexadecimal 整数 进制 二进制 八进制 十进制 十六进制',
      fields:[field('source',t('整数','Integer'),'',{maxLength:2051,wide:true,placeholder:'0xFF'}),number('from',t('原进制','Input base'),16,2,36),number('to',t('目标进制','Output base'),10,2,36)],
      note:t('最多 2048 位，使用 BigInt。2、8、16 进制分别接受 0b、0o、0x 前缀。负数按符号转换。','Up to 2048 digits with BigInt. Bases 2, 8 and 16 accept 0b, 0o and 0x prefixes respectively. Negative numbers retain their sign.'),
      sample:{source:'0x20000000000001',from:16,to:10},run:numberBase
    },
    {
      id:'html-entities',category:'convert',icon:'case-sensitive',
      title:t('HTML 实体转义','HTML character references'),
      description:t('转义标签与引号，或把非 ASCII 文字转换为十六进制字符引用。','Escape markup and quotes or encode non-ASCII text as hexadecimal character references.'),
      action:convert,keywords:'html entities escape unescape numeric unicode 编码 解码 字符 实体 转义',
      fields:[select('mode',t('处理方式','Operation'),[
        ['escape',t('转义特殊字符','Escape special characters')],['ascii',t('转义特殊字符和非 ASCII 文字','Escape special and non-ASCII characters')],['decode',t('还原常见实体与数值引用','Decode common names and numeric references')]
      ]),input(t('文本','Text'),'<p>Tea & coffee</p>')],
      note:t('每次还原一层，数值按 Unicode 码点处理，未识别的名称原样保留。支持的名称有 ','Decode one layer at a time. Numeric references use Unicode code points. Unsupported names stay intact. Supported names include ') + Object.keys(entities).join(', ') + '.',
      sample:{mode:'ascii',source:'<span title="Tea & Coffee">茶 🍵</span>'},run:htmlEntities
    },
    {
      id:'css-gradient',category:'dev',icon:'image',
      title:t('CSS 线性渐变','CSS linear gradient'),
      description:t('选起止颜色和方向，可在中点加入第三种颜色。','Choose two colors and a direction, with an optional third color at the midpoint.'),
      action:css,keywords:'css background linear gradient angle 背景 色彩 渐变 角度',
      fields:[color('start',t('起点','Start'),'#14532d'),color('end',t('终点','End'),'#fef3c7'),
        number('angle',t('角度（度）','Angle (degrees)'),135,0,360),color('middle',t('中点','Midpoint'),'#5eead4'),
        flag('withMiddle',t('启用中点颜色','Include the midpoint color'))],
      note:t('0° 向上，90° 向右。三种颜色时中点位于 50%。','0° points up and 90° points right. A third color sits at 50%.'),
      sample:{start:'#1e3a8a',middle:'#14b8a6',end:'#fef3c7',angle:125,withMiddle:true},run:gradient
    },
    {
      id:'css-shadow',category:'dev',icon:'blocks',
      title:t('CSS 盒阴影','CSS box shadow'),
      description:t('调整阴影偏移、模糊、扩展与透明度，生成内外阴影样式。','Set offsets, blur, spread and opacity for an inset or outer shadow.'),
      action:css,keywords:'CSS box shadow inset rgba blur opacity 阴影 内阴影 模糊 透明度',
      fields:[number('x',t('水平偏移 px','Horizontal offset (px)'),0,-100,100),number('y',t('垂直偏移 px','Vertical offset (px)'),8,-100,100),
        number('blur',t('模糊 px','Blur (px)'),20,0,200),number('spread',t('扩展 px','Spread (px)'),-4,-100,100),
        color('color',t('颜色','Color'),'#172554'),number('opacity',t('不透明度 %','Opacity (%)'),24,0,100),
        flag('inset',t('内阴影','Inset'))],
      sample:{x:3,y:10,blur:22,spread:-5,color:'#172554',opacity:30,inset:false},run:shadow
    },
    {
      id:'color-formats',category:'convert',icon:'sparkles',
      title:t('HEX、RGB 与 HSL 互转','HEX, RGB and HSL'),
      description:t('输入一种不透明颜色，获取三种常用 CSS 色值。','Enter an opaque color and get three commonly used CSS representations.'),
      action:convert,keywords:'hex rgb hsl css color 颜色 色值 转换 十六进制',
      fields:[field('source',t('颜色值','Color value'),'',{placeholder:t('#3a7 或 rgb(51, 170, 119)','#3a7 or rgb(51, 170, 119)'),wide:true})],
      note:t('可用 #RGB、#RRGGBB、RGB 整数通道或 HSL 角度和百分比。统一按 8 位 sRGB 通道计算，灰色的色相显示为零。','Use #RGB, #RRGGBB, integer RGB channels, or HSL degrees and percentages. Conversion uses 8-bit sRGB channels. Grays display a hue of zero.'),
      sample:{source:'hsl(210, 75%, 40%)'},run:colorFormats
    },
    {
      id:'color-contrast',category:'dev',icon:'sun',
      title:t('文字颜色对比度','Text contrast checker'),
      description:t('比较前景色和背景色，核对 WCAG 2.2 普通文字与大号文字的 AA、AAA 阈值。','Compare foreground and background colors against WCAG 2.2 AA and AAA text thresholds.'),
      action:t('检查对比度','Check contrast'),keywords:'wcag contrast ratio accessibility AA AAA 颜色 可访问性 对比度 无障碍',
      fields:[color('fg',t('文字颜色','Text color'),'#1f2937'),color('bg',t('背景颜色','Background'),'#ffffff')],
      note:t('按不透明纯色、未舍入的比值判断。大号文字一般指至少 18 pt，或加粗且至少 14 pt。此项只检查颜色组合。','Results use unrounded ratios for opaque solid colors. Large text is generally at least 18 pt, or 14 pt bold. This check covers the color pair only.'),
      sample:{fg:'#526178',bg:'#f8fafc'},run:contrast
    }
  ];
  return definitions.map(({run,...tool})=>({
    ...tool,
    async run(values) {
      const input = {};
      for (const f of tool.fields) {
        let value = values[f.key] ?? f.value ?? '';
        const problem = f.label + t(' 的输入无效。',' has an invalid value.');
        if (f.type === 'number') {
          check(Number.isInteger(value) && value>=f.min && value<=f.max,
            f.label + t(' 须为范围内的整数 ',' must be a whole number in range ') + f.min + '–' + f.max);
        } else if (f.type === 'color') value = toHex(fromHex(value,t));
        else if (f.type === 'checkbox') check(typeof value==='boolean',problem);
        else if (f.type === 'select') check(f.options.some(([key])=>key===value),problem);
        else {
          check(typeof value==='string' && (f.optional || value.trim()),problem);
          check(value.length <= f.maxLength, f.label+t(' 最多允许的字符数为 ',' maximum characters ') + f.maxLength);
        }
        input[f.key] = value;
      }
      const result = await run(input,t);
      check(result.text.length<=OUTPUT_LIMIT,t('输出过长，请拆分输入。','Output too long. Split the input into smaller pieces.'));
      return result;
    }
  }));
}

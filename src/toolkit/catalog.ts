import {solarTools} from '../data/solar-tools.js';
import {energyTools} from '../data/energy-tools';
import {workbenches} from '../data/tool-workbenches';
import {loaders} from './loaders';
import type {Tool} from './types';

const original = [
  ['json','json/','dev','braces','JSON 工作台','JSON workspace','格式化、校验、压缩或按键名排序。','Format, validate, minify or sort keys.','format validate 校验 格式化 美化 排序'],
  ['cron','cron/','time dev','calendar-clock','Cron 计划预览','Cron schedule','检查五段式表达式，预览下五次本地触发时间。','Check a five-field schedule and preview the next five runs.','time 计划 定时任务'],
  ['jwt','jwt/','dev','file-key','JWT 载荷查看','JWT inspector','在本地查看头部、载荷和时间字段，不验证签名。','View header, payload and timestamps locally without verifying the signature.','token 解析'],
  ['encoding','lab/#encoding','convert dev text','binary','编码与 SHA-256','Encoding & SHA-256','文本与 Base64、URL 编码互转，计算摘要。','Convert Base64 and URL encoding or compute a digest.','base64 url encode decode 转码 解码'],
  ['timestamp','lab/#timestamp','time dev convert','clock-3','时间戳转换','Timestamp converter','对照 Unix 秒、毫秒、当地时间和 UTC。','Compare Unix seconds, milliseconds, local time and UTC.','unix ISO 日期'],
  ['text','lab/#text','text','case-sensitive','文本处理','Text tools','字数统计、逐行清理、去重、排序和大小写。','Count characters, trim lines, sort, remove duplicates and change case.','去重 deduplicate count 字符 统计'],
  ['generator','lab/#generator','dev','key-round','UUID 与密码生成','UUID and password generator','本地生成随机密码或 UUID。','Generate random passwords or identifiers locally.','random 随机 密码'],
  ['regex','lab/#regex','dev text','regex','正则表达式测试','Regex tester','查看匹配位置和分组，用样例试写规则。','Try a pattern on sample text and inspect matches and groups.','regexp 正则 匹配'],
  ['image','lab/#image','media convert','image','图片缩放与压缩','Image resizing','调尺寸、压缩体积，转换 PNG、JPEG 和 WebP。','Resize, compress or convert PNG, JPEG and WebP.','webp jpg png 照片 图片压缩 格式转换'],
];

export function categories(zh:boolean){
  return [
    ['files','folder-open','文件处理','Files'],['media','image','图片影音','Image & audio'],
    ['office','clipboard-check','办公','Office'],['text','case-sensitive','文字','Text'],
    ['time','clock-3','日期时间','Date & time'],['life','lightbulb','日常','Everyday'],
    ['energy','lightbulb','储能与电力','Energy'],['math','calculator','计算','Calculators'],['convert','binary','格式转换','Conversion'],['dev','code-xml','开发','Developer']
  ].map(([id,icon,cn,en])=>({id,icon,title:zh?cn:en}));
}

export type Card = {id:string; href:string; icon:string; category:string; title:string; description:string; keywords:string; symbol?:string; group?:string; tool?:Tool};
// Natural phrases and reversed word order used in the directory and global search.
const aliases:Record<string,string>={
  pdf:'合并PDF 拆分PDF PDF分割 旋转PDF PDF合并 PDF拆页 PDF拆分',
  csv:'表格转JSON JSON转表格 JSON转CSV CSV转JSON TSV转JSON',
  diff:'比较文本 文件比较 文本比较 对比文本 JSON对比 比较JSON',
  json:'格式化JSON JSON格式化 校验JSON 压缩JSON 美化JSON JSON formatter pretty print pretty-print prettyprint beautifier',
  'solar-bill':'光储收益 光储结算 光伏储能收益 solar storage revenue',
  image:'压缩图片 图片格式转换 调整图片大小 图片改尺寸 证件照压缩 resize image',
  qr:'生成二维码 链接转二维码 网址转二维码 QR generator',
  'images-pdf':'图片转PDF 照片转PDF JPG转PDF PNG转PDF 合并图片到PDF image to pdf jpg to pdf',
  'image-join':'拼图 拼长图 长图拼接 图片拼接 合并图片 join images collage',
  'image-crop':'裁剪图片 裁切图片 剪裁照片 crop image',
  'image-watermark':'图片加水印 添加水印 照片加字',
  'image-redact':'图片打码 照片打码 图片马赛克 局部遮盖',
  'image-palette':'图片取色 照片取色 颜色提取',
  'image-ico':'图标生成 图片转ICO 制作favicon',
  'image-data-url':'图片转Base64 Base64转图片 图片编码',
  'pdf-numbers':'PDF加页码 添加PDF页码',
  'image-contact-sheet':'拼版 照片拼图 九宫格',
  'chinese-convert':'简体转繁体 繁体转简体 繁简转换 简繁互转',
  pinyin:'中文转拼音 拼音转换 姓名拼音',
  'cjk-spacing':'中英文空格 自动加空格',
  redact:'手机打码 信息脱敏 文本脱敏 隐私打码',
  'markdown-table':'表格转Markdown Excel转Markdown',
  'line-sets':'名单比对 交集 并集 差集 名单对比',
  'batch-replace':'批量替换文本 替换文字 文字替换',
  'word-frequency':'字频统计 词频统计 关键词统计',
  subtitle:'字幕转换 SRT转VTT 字幕同步 调整字幕时间',
  'date-span':'计算天数 日期计算器 日期相差几天 天数差 工作日计算 日期天数 间隔天数',
  'work-hours':'工时计算 时间差 计算工时 时间间隔 时间计算器 分钟差',
  'time-zones':'时区转换 时差计算 世界时钟 时区换算 时差查询',
  'color-formats':'颜色转换 色值转换 颜色格式转换 RGB转HEX HEX转RGB',
  'number-base':'进制转换 二进制转十进制 十进制转十六进制 十六进制转十进制',
  'yaml-json':'JSON转YAML YAML转JSON YML转JSON',
  'xml-json':'XML转JSON', 'json-types':'JSON转TS JSON转TypeScript',
  'split-bill':'AA制计算器 分摊费用 费用均摊', 'random-teams':'随机抽签 随机抽奖 随机分组器',
  'transfer-time':'网速换算 下载时间 下载时长','image-size':'等比例缩放 分辨率换算',
};
export async function catalog(zh:boolean):Promise<Card[]> {
  const l=zh?0:1;
  const cards:Card[]=original.map(([id,href,category,icon,cn,en,cDesc,eDesc,keywords])=>({id,href,category,icon,title:zh?cn:en,description:zh?cDesc:eDesc,keywords:[keywords,cn,en].join(' ')}));
  cards.splice(1,0,...workbenches.map(w=>({id:w.id,href:w.id+'/',category:w.categories,title:w.title[l],icon:'blocks',symbol:w.symbol,description:w.description[l],keywords:w.keywords})));
  for(const [group,load] of Object.entries(loaders)){
    for(const tool of (await load()).tools(zh)){
      if(!/^[a-z][a-z0-9-]*$/.test(tool.id)||cards.some(c=>c.id===tool.id)||!categories(zh).some(c=>c.id===tool.category))throw Error('Invalid tool: '+tool.id);
      const {id,title,description,category,keywords,icon}=tool;
      cards.push({id,href:id+'/',icon,category,title,description,keywords,group,tool});
    }
  }
  for(const x of solarTools)cards.push({
    id:'solar-'+x.id,href:'energy/month/#'+x.id,category:'energy',icon:x.icon,
    title:x.title[l],description:x.summary[l],keywords:['光伏 储能 电力 solar storage',...x.title,x.keys].join(' ')
  });
  for(const x of energyTools)cards.push({
    id:'energy-'+x.id,href:'energy/#'+x.id,category:'energy',icon:x.icon,
    title:x.title[l],description:x.summary[l],keywords:['储能 电力 云平台 energy',...x.title,x.keys].join(' ')
  });
  for(const card of cards)card.keywords+=' '+card.id+' '+(aliases[card.id]??'');
  return cards;
}

export async function toolRoutes(zh:boolean) {
  const cards=await catalog(zh);
  return cards.filter(c=>c.group||c.symbol).map(card=>({
    params:{workbench:card.id},
    props:{id:card.id}
  }));
}

import { familyOf, isRecord } from './series.mjs';

// Historic Markdown stays in version control. Publish the measurements once,
// without the repeated article introductions, opinions and questions.
export function sampleOf(slug, post) {
  if (!isRecord(slug)) throw Error('Expected a reference record: ' + slug);
  const family = familyOf(slug);
  const { title, pubDate, tags, ai } = post.data;
  const body = post.body.replaceAll('\r\n', '\n');
  const date = new Date(ai?.eventDate ?? pubDate).toISOString().slice(0, 10);
  const sources = Array.from(body.matchAll(/\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)/g), m => [m[1],m[2]]);
  const code = Array.from(body.matchAll(/^```(\w+)\n([\s\S]*?)\n```/gm), m => [m[1],m[2]]);
  const tables = Array.from(body.matchAll(/(?:^\|.*\|[ \t]*\n)+/gm), m => m[0].trim()
    .split('\n').filter((_,i) => i !== 1).map(row => row.slice(1,-1).split('|').map(s => s.replaceAll('`','').trim())));
  const changes = Array.from(body.matchAll(/^- ([^\n]*(?:·|→)[^\n]*)$/gm), m => m[1].replaceAll('`',''))
    .filter(s => !s.includes(']('));
  if (family === 'ai-wheel' && !tables.length && !changes.length) {
    const notes = body.split(/^## /m)[1].split('\n\n').slice(2).join('\n').replaceAll('`','').trim();
    if (notes) changes.push(notes);
  }
  const prices = Array.from(body.matchAll(/([\d,]+) × ([\d.eE+-]+) ÷ 1,000,000/g), m => [Number(m[1].replaceAll(',','')), Number(m[2])]);
  const java = code.find(([lang]) => lang === 'java')?.[1] || '';
  const outputs = code.filter(([lang]) => lang === 'text').map(([,text]) => text);
  let group, value, name = title;
  switch(family) {
    case 'java-api':
      group = java.match(/show\((\w+)\./)?.[1] || slug.split('-')[2];
      name = java.match(/show\(([\w.]+)\(/)?.[1] || title;
      value = outputs[0].split('\n').join('  ');
      break;
    case 'java-prob':
      group = java.match(/new (\w+)Distribution\(/)?.[1];
      value = outputs[0];
      break;
    case 'java-xquery':
      group = slug.split('-')[2];
      name = slug.slice(family.length+1);
      value = Array.from(outputs[0].matchAll(/^items = (\d+)/gm), m => m[1]).join(' · ');
      break;
    case 'ai-onnx':
      group = title.match(/^(?:ONNX )?([\w]+)(?: in ONNX|[：: ])/i)?.[1] || slug.split('-')[2];
      name = code.find(([lang]) => lang === 'python')?.[1].match(/probe\("([^"]+)"/)?.[1] || title;
      value = outputs.map(out => Array.from(out.matchAll(/^changed = (\d+)/gm), m=>m[1]).join(' + ') || 'Δ shape').join(' / ');
      break;
    case 'ai-wheel':
      group = ai.publisher.split(' · ')[0];
      name = title.split(' · ')[0];
      value = title.slice(name.length).replace(/^[ ·]+/,'') || title;
      break;
    case 'ai-catalog':
      group = tags.at(-1);
      name = body.match(/(?:model ID |模型标识 )`([^`]+)`/)?.[1] || title;
      value = prices.map(([,rate]) => rate).join(' / ');
      break;
  }
  const parameters = java.match(/var d = new (.*);/)?.[1];
  const formula = java.match(/double value = (.*);/)?.[1];
  const attributes = body.match(/`(\{".*?\})`/)?.[1];
  const inputs = family === 'java-api' ? Array.from(java.matchAll(/^ +show\((.*)\);/gm), m=>m[1]) :
    family === 'java-xquery' ? Array.from(java.matchAll(/^ +"(.*)",?$/gm), m=>m[1].replaceAll('\\"','"').replaceAll('\\\\','\\')) : [];
  const answers = family === 'java-api' ? outputs[0].split('\n') : family === 'java-xquery' ? outputs[0].split(/(?=^items = )/m) : [];
  const checks = inputs.length && inputs.length === answers.length ? inputs.map((q,i) => [q,answers[i].trim()]) : [];
  const scope = family === 'ai-wheel' ? code[0][1].match(/\.whl" "([^"]+)"/)?.[1] : undefined;
  if (!group || !value || !sources.length || !name ||
      (family === 'ai-catalog' ? prices.length !== 2 || !tables.length : !code.length)) throw Error('Incomplete data: ' + slug);
  return {
    row: {slug, group, date, name, title, value},
    detail: {slug, title, date, sources, code, tables, changes, prices, parameters, formula, attributes, checks, scope}
  };
}

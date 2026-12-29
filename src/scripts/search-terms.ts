// Expand known spellings only. Punctuation can be part of a language name.
export function searchTerm(raw:string) {
  return raw.trim().normalize('NFKC').toLowerCase()
    .replace(/^#\s*(\d{1,3})$/, '$1')
    .replace(/\bspring[-_]?(boot|ai)\b/g,'spring $1');
}

export function correction(term:string) {
  return /^spring\s*boo[t]?s?$/.test(term) && term!=='spring boot' ? 'Spring Boot'
    : /^jav(a|aa)?$/.test(term) && term!=='java' ? 'Java' : '';
}

// Canonical terms shared by the site search and AI library.
export function aiQuery(raw:string) {
  return searchTerm(raw)
    .replace(/^(ai|artificial intelligence)$/, '人工智能')
    .replace(/模型上下文协议|\bmodel context protocol\b/g,'mcp')
    .replace(/检索增强生成|\bretrieval[ -]augmented generation\b/g,'rag')
    .replace(/大语言模型|大模型|\blarge language models?\b/g,'llm');
}

const intro = new Set(['ai-token-count-chinese-signs','ai-context-and-examples','ai-hallucination-ferry-notice']);
export const introTerms = (slug:string) => intro.has(slug) ? '人工智能 llm' : '';

// Match acronyms next to Chinese text or punctuation, never inside "average" or "dragon".
const acronyms=new Map(['ai','rag','mcp','llm','gpt','onnx'].map(word=>
  [word,new RegExp('(?:^|[^a-z])'+word+'(?:$|[^a-z])')] as const));
export const isAcronym = (word:string) => acronyms.has(word);
export function hasTerm(text:string,word:string) {
  return acronyms.get(word)?.test(text) ?? text.includes(word);
}

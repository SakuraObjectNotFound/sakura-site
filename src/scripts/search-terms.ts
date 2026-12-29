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

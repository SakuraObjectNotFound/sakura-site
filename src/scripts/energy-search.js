const aliases=[
 ['ems','能量管理系统','能源管理系统','energy management system'],
 ['bms','电池管理系统','battery management system'],
 ['pcs','储能变流器','power conversion system'],
 ['需量','demand'],
 ['现货','spot market','spot price'],
 ['光伏','pv','photovoltaic'],
 ['电表','meter'],
 ['soc','荷电状态','state of charge'],
 ['soh','健康状态','state of health']
];
const forms=new Map(aliases.flatMap(words=>words.map(word=>[word,words])));

// Only match a short identifier on its own, including when adjacent to Chinese text.
export function energySearch(query){
 const phrase=query.trim().toLowerCase();
 const terms=(forms.has(phrase)?[phrase]:phrase.split(/\s+/)).filter(Boolean).map(term=>{
   const matches=(forms.get(term)??[term]).map(word=>{
     if(!/^[a-z]{2,5}$/.test(word))return text=>text.includes(word);
     const pattern=new RegExp('(^|[^a-z0-9])'+word+'(?=$|[^a-z0-9])');
     return text=>pattern.test(text);
   });
   return text=>matches.some(match=>match(text));
 });
 return (title,keywords,summary,category)=>{
   const parts=[title,keywords,summary,category].map(text=>text.toLowerCase());
   let score=0;
   for(const term of terms){
     const idx=parts.findIndex(term);
     if(idx<0)return -1;
     score+=4-idx;
   }
   return score;
 };
}

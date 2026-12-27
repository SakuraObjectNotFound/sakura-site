import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

export async function publicAssets(dir) {
  const asset = (name, ext, bytes) => {
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16);
    const href = '/_astro/'+name+'-'+hash+'.'+ext;
    writeFileSync(join(dir,href),bytes);
    return href;
  };
  const art = new Map();
  for (const file of readdirSync(join(dir,'design'))) {
    if (!/^(?:satellite(?:-small)?\.webp|nav-[\w-]+\.svg)$/.test(file)) continue;
    const path='/design/'+file;
    art.set(path,asset(...file.split('.'),readFileSync(join(dir,path))));
  }

  // Split the original sheet at build time using the same percentage offsets as CSS.
  const sheet = readFileSync(join(dir,'design/prints.webp'));
  const {width,height} = await sharp(sheet).metadata();
  const tiles = await Promise.all([[12,1],[91,1],[12,50],[98,50],[2,99],[98,99]].map(async ([x,y],i)=>{
    const w=Math.round(width/(i<3?2.88:2.22)), h=Math.round(height/(i<3?3.08:3.10));
    const crop=sharp(sheet).extract({left:Math.round((width-w)*x/100),top:Math.round((height-h)*y/100),width:w,height:h});
    const url=asset('print'+i,'webp',await crop.clone().webp({quality:87}).toBuffer());
    // Only the first three tiles appear in the narrow post list (up to 162 CSS px).
    const compact=i<3?asset('print'+i+'-small','webp',await crop.resize({width:192}).webp({quality:88}).toBuffer()):null;
    return {url,compact};
  }));
  const styles = css => {
    if (!css.includes('/design/prints.webp')) return css;
    // Retain the slightly tighter crop on narrow screens.
    const home=css.includes('.desk-art'), books=css.includes('.book-print');
    css=css.replaceAll(/url\(['"]?\/design\/prints\.webp['"]?\)/g,'none');
    tiles.forEach(({url,compact},i)=>{
      if(home)css+=' .desk-art.art-'+i+':before{background-image:url('+url+');background-size:100% 100%}';
      if(home&&compact)css+=' @media(max-resolution:1dppx){.desk-art.art-'+i+':before{background-image:url('+compact+')}}';
      if(books&&i>=3)css+=' .book-print.print-'+i+'{background-image:url('+url+');background-size:100% 100%}';
    });
    if(home) css+=' @media(max-width:660px){.front .feed-row .desk-art:before{background-size:124% 100%}.front .book-strip .desk-art:before{background-size:136% 100%}}';
    return css;
  };

  // Search never needs reading times, dates or revisions. Keep the full reader
  // export independent so saved articles and older clients can still use it.
  const paths={};
  for(const lang of ['zh','en']) {
    const read=folder=>JSON.parse(readFileSync(join(dir,folder,lang+'.json'),'utf8'));
    const rows=read('reader-index'), extras=read('discovery');
    const pack=sample=>rows.filter(r=>!!r.record===sample).map(r=>{
      const a=[r.id,r.title,r.aliases,r.topics,r.byline,r.ai,r.chapters];
      while(a.at(-1)==null)a.pop();
      return a;
    });
    paths[lang]=[pack(false),pack(true),extras].map((rows,i)=>{
      const body=JSON.stringify(rows);
      const name=['catalog','samples','links'][i]+'-'+lang;
      const path=asset(name,'json',body);
      // CSP on tools and games allows static modules but forbids fetch.
      writeFileSync(join(dir,path.slice(0,-5)+'.js'),'export default '+body+';');
      return path;
    }).join(' ');
  }
  function html(doc,lang) {
    if(doc.includes('/design/prints.webp')){
      doc=doc.replace(/<style>([\s\S]*?)<\/style>/g,
        (_,css)=>'<style>'+styles(css)+'</style>');
    }
    return doc.replace('id="library-search"', 'id="library-search" data-index="'+paths[lang]+'"')
      .replace(/\/design\/(?:satellite(?:-small)?\.webp|nav-[\w-]+\.svg)/g,path=>art.get(path)??path);
  }
  return {styles,html};
}

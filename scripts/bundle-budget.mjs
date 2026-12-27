import {mkdirSync, writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';

// Keep build diagnostics outside dist. Follow static imports only. Executing
// the optional interpreters and file converters has a separate resource cost.
export function bundleBudget(){
  return {
    name:'client-bundle-budget', apply:'build',
    generateBundle(_options,bundle){
      if(this.environment?.config.consumer==='server')return;
      const chunks=Object.values(bundle).filter(c=>c.type==='chunk'&&c.fileName.endsWith('.js'));
      if(!chunks.length)return;
      const sizes=new Map(chunks.map(c=>[c.fileName,gzipSync(c.code).length]));
      const report=chunks.map(c=>{
        const seen=new Set();
        function total(file){
          if(!sizes.has(file)||seen.has(file))return 0;
          seen.add(file);
          return sizes.get(file)+bundle[file].imports.reduce((bytes,f)=>bytes+total(f),0);
        }
        const modules=Object.entries(c.modules).map(([id,m])=>[
          id.replaceAll('\\','/').replace(process.cwd().replaceAll('\\','/')+'/',''),m.renderedLength
        ]);
        return {file:c.fileName,entry:c.isEntry,bytes:Buffer.byteLength(c.code),gzip:sizes.get(c.fileName),
          initialGzip:total(c.fileName),modules:modules.sort((a,b)=>b[1]-a[1])};
      });
      mkdirSync('.astro',{recursive:true});
      writeFileSync('.astro/client-bundles.json',JSON.stringify(report,null,2));
      const limits=[['SolarTools.',14],['LibrarySearch.',22],['CodeLab.',120],['HomePage.',6]];
      for(const item of report.filter(c=>c.entry)){
        const limit=limits.find(([name])=>item.file.includes('/'+name));
        if(limit&&item.initialGzip>limit[1]*1024)this.error(item.file+' exceeds '+limit[1]+' KiB gzip including static imports');
      }
    }
  };
}

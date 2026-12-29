(() => {
  const key='sakura:recent-tools:v1';
  let timer;
  function remember(){
    const part=location.pathname.split('/tool/')[1]?.split('/')[0];
    const selected=location.hash.slice(1)||'runtime';
    if(part==='energy'&&![...document.querySelectorAll('[data-engine]')].some(el=>el.dataset.engine===selected))return;
    const id=part==='energy'?'energy-'+selected:part==='lab'?location.hash.slice(1)||'encoding':part;
    if(part==='lab'&&!['encoding','timestamp','text','generator','regex','image'].includes(id))return;
    if(!id||!/^[a-z][a-z0-9-]{0,55}$/.test(id))return;
    try{
      const stored=JSON.parse(localStorage.getItem(key)||'[]');
      const recent=Array.isArray(stored)?stored.filter(x=>typeof x==='string'&&x!==id):[];
      localStorage.setItem(key,JSON.stringify([id,...recent].slice(0,12)));
      localStorage.setItem(key+':last',JSON.stringify({id,when:Date.now()/1000}));
    }catch{}
  }
  remember();
  window.addEventListener('hashchange',remember);
  if(location.pathname.endsWith('/lab/'))document.addEventListener('click',()=>{
    clearTimeout(timer);
    timer=setTimeout(remember,100);
  });
})();

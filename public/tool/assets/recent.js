(() => {
  const key='sakura:recent-tools:v1';
  let timer;
  const month=location.pathname.endsWith('/tool/energy/month/');
  function remember(step){
    const part=location.pathname.split('/tool/')[1]?.split('/')[0];
    const selected=step||location.hash.slice(1)||(month?'quality':'runtime');
    if(month){
      if(!['quality','dispatch','bill'].includes(selected))return;
    }else if(part==='energy'&&![...document.querySelectorAll('[data-engine]')].some(el=>el.dataset.engine===selected))return;
    const id=month?'solar-'+selected:part==='energy'?'energy-'+selected:part==='lab'?location.hash.slice(1)||'encoding':part;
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
  window.addEventListener('hashchange',()=>remember());
  if(month)document.addEventListener('solar-step',event=>remember(event.detail));
  if(location.pathname.endsWith('/lab/'))document.addEventListener('click',()=>{
    clearTimeout(timer);
    timer=setTimeout(remember,100);
  });
})();

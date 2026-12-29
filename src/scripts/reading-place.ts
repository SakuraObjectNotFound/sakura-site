// Shared paragraph numbers are local to one heading. No text leaves the page.
type Place={section:number; sections:number; block:number; blocks:number; part:number; within:number; total:number; key?:string};
const clamp=(n:number)=>Math.min(1,Math.max(0,n));

export function readingPlace(text:HTMLElement, top:()=>number) {
  const groups:HTMLElement[][]=[[]];
  const keys:string[]=[''];
  const marked=text.querySelector('[data-reading-section]');
  for(const node of text.children) {
    if(!(node instanceof HTMLElement)||!node.offsetHeight||node.matches('[data-parallel]')) continue;
    if(node.matches('h2,h3')) {
      const before=node.previousElementSibling;
      const key=before?.getAttribute('data-reading-section') || before?.querySelector('[id^="case-"]')?.id || '';
      // On marked articles a translation-only subheading belongs to its preceding chapter.
      if(!marked||key) {
        groups.push([]);
        keys.push(key);
      }
    }
    const group=groups.at(-1)!;
    node.dataset.readingBlock=(groups.length-1)+'-'+group.length;
    group.push(node);
  }
  const bounds=(group:HTMLElement[])=>{
    const start=group[0].getBoundingClientRect().top;
    return {start,height:Math.max(1,group.at(-1)!.getBoundingClientRect().bottom-start)};
  };
  function current():Place|undefined {
    const y=top(),box=text.getBoundingClientRect();
    if(box.top>y || box.bottom<=y) return;
    for(const [section,group] of groups.entries()) {
      const block=group.findIndex(node=>node.getBoundingClientRect().bottom>y);
      if(block<0) continue;
      const rect=group[block].getBoundingClientRect(), course=bounds(group);
      return {section,sections:groups.length,block,blocks:group.length,key:keys[section],
        part:clamp((y-rect.top)/rect.height),within:clamp((y-course.start)/course.height),
        total:clamp((y-box.top)/box.height)};
    }
  }
  // Keep the visible code line, not the percentage of a whole code sample.
  const blocks=groups.flat();
  function layoutAnchor() {
    const y=top(),box=text.getBoundingClientRect();
    if(box.top>y || box.bottom<=y) return;
    const firstVisible=(nodes:ArrayLike<HTMLElement>)=>{
      let lo=0,hi=nodes.length;
      while(lo<hi) {
        const mid=(lo+hi)>>>1;
        if(nodes[mid].getBoundingClientRect().bottom<=y) lo=mid+1;
        else hi=mid;
      }
      return nodes[lo];
    };
    const block=firstVisible(blocks);
    if(!block || block.getBoundingClientRect().top>y+48) return;
    const node=block.matches('pre') ? firstVisible(block.querySelectorAll<HTMLElement>('.line'))??block : block;
    const rect=node.getBoundingClientRect();
    if(rect.height>0) return {node,part:clamp((y-rect.top)/rect.height)};
  }
  function restoreLayout(anchor?:ReturnType<typeof layoutAnchor>) {
    if(anchor?.node.isConnected) follow(anchor.node,anchor.part);
    else stop?.();
  }
  function sectionOf(place:Place) {
    return place.key ? groups[keys.indexOf(place.key)] :
      place.sections===groups.length ? groups[place.section] : undefined;
  }
  function restore(place?:Place) {
    if(!place) return stop?.();
    const group=sectionOf(place);
    const target=group?.length===place.blocks && group[place.block];
    if(target) return follow(target,place.part);
    approximate(group?.length ? group : text,group?.length ? place.within : place.total);
  }
  function approximate(target:HTMLElement|HTMLElement[],part:number) {
    const note=document.querySelector<HTMLElement>('[data-reading-approximate]');
    if(note) {
      note.hidden=false;
      window.setTimeout(()=>{note.hidden=true},5000);
    }
    follow(target,part);
  }
  // The translated page can finish applying the reader's font after first paint.
  // Follow layout changes briefly, but never override a user's next action.
  let stop: (()=>void)|undefined;
  function follow(target:HTMLElement|HTMLElement[],part:number) {
    stop?.();
    const align=()=>{
      const area=Array.isArray(target)?bounds(target):target.getBoundingClientRect();
      const y=('start' in area?area.start:area.top)+area.height*part;
      window.scrollBy({top:y-top(),behavior:'instant'});
    };
    const input=new AbortController();
    const resize=new ResizeObserver(align);
    const end=()=>{
      clearTimeout(timeout);
      resize.disconnect();
      input.abort();
      stop=undefined;
    };
    const timeout=window.setTimeout(end,1200);
    stop=end;
    for(const event of ['pointerdown','keydown','wheel','touchmove','pagehide']) {
      window.addEventListener(event,end,{capture:true,signal:input.signal,passive:true});
    }
    resize.observe(text);
    if(text.parentElement) resize.observe(text.parentElement);
    align();
  }
  function parallelPlace() {
    const copy=document.querySelector<HTMLElement>('[data-parallel][open] .parallel-copy');
    if(!copy) return;
    const box=copy.getBoundingClientRect();
    const line=Math.max(box.top,top());
    if(box.bottom<=line || line>=innerHeight ||
       (box.top>innerHeight/2 && !copy.scrollTop && !copy.matches(':focus')))return;
    const block=[...copy.querySelectorAll<HTMLElement>('[data-parallel-block]')]
      .find(p=>p.getBoundingClientRect().bottom>line);
    if(!block)return;
    const rect=block.getBoundingClientRect();
    return 'parallel-place-'+block.dataset.parallelBlock+'-'+Math.round(clamp((line-rect.top)/rect.height)*10000);
  }
  // The fragment is a one-use position, never a request parameter or saved draft.
  document.addEventListener('click',event=>{
    const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-language-switch]');
    if(!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const dest=new URL(link.href);
    if(dest.origin!==location.origin || dest.pathname===location.pathname ||
       (dest.hash && !/^#(?:part|case)-/.test(dest.hash))) return;
    const sources=document.querySelector<HTMLDetailsElement>('#reading-sources[open]');
    if(sources) {
      const rect=sources.getBoundingClientRect();
      const inset=document.querySelector<HTMLElement>('.site-header')?.offsetHeight??0;
      if(rect.top<=Math.max(144,top()) && rect.bottom>inset+20) {
        dest.hash=sources.id;
        link.href=dest.href;
        return;
      }
    }
    const parallel=parallelPlace();
    if(parallel) {
      dest.hash=parallel;
      link.href=dest.href;
      return;
    }
    // Keep shareable chapter links when a heading is at the reading line.
    const y=top();
    const near=groups.findIndex(group=>group[0]?.matches('h2,h3')&&
      Math.abs(group[0].getBoundingClientRect().top-y)<=42);
    if(near>0) {
      // A translated short story can combine two sections into one.
      const box=text.getBoundingClientRect();
      const progress=Math.round(clamp((y-box.top)/box.height)*10000);
      dest.hash=keys[near].startsWith('case-')?keys[near]:
        marked?'reading-section-'+keys[near]:'reading-heading-'+near+'-'+groups.length+'-'+progress;
      link.href=dest.href;
      return;
    }
    const here=current();
    if(!here || here.total<.005) return;
    dest.hash='reading-place-'+[here.section,here.sections,here.block,here.blocks,
      ...[here.part,here.within,here.total].map(x=>Math.round(x*10000))].join('-')+
      (here.key?'-'+here.key:'');
    link.href=dest.href;
  });
  const section=/^#reading-section-([a-z][a-z0-9-]{0,100})$/.exec(location.hash);
  const numbered=/^#reading-heading-(\d{1,5})-(\d{1,5})-(\d{1,5})$/.exec(location.hash);
  const parallel=/^#parallel-place-(\d{1,5})-(\d{1,5})$/.exec(location.hash);
  const fragment=/^#reading-place-((?:\d{1,5}-){6}\d{1,5})(?:-([a-z][a-z0-9-]{0,100}))?$/.exec(location.hash);
  if(section || numbered) {
    const index=section ? keys.indexOf(section[1]) :
      Number(numbered![2])===groups.length ? Number(numbered![1]) : -1;
    const heading=groups[index]?.[0];
    const url=new URL(location.href);
    url.hash=heading?.id??'';
    history.replaceState(history.state,'',url);
    heading?.scrollIntoView({block:'start',behavior:'instant'});
    if(!heading && numbered) requestAnimationFrame(()=>approximate(text,clamp(Number(numbered[3])/10000)));
  } else if(parallel) {
    history.replaceState(history.state,'',location.pathname+location.search);
    const node=text.children[Number(parallel[1])];
    if(node instanceof HTMLElement&&node.matches('p,blockquote,ul,ol'))
      requestAnimationFrame(()=>follow(node,clamp(Number(parallel[2])/10000)));
  } else if(fragment) {
    const [section,sections,block,blocks,part,within,total]=fragment[1].split('-').map(Number);
    history.replaceState(history.state,'',location.pathname+location.search);
    const place={section,sections,block,blocks,key:fragment[2],part:clamp(part/10000),within:clamp(within/10000),total:clamp(total/10000)};
    requestAnimationFrame(()=>restore(place));
  }
  return {current,restore,layoutAnchor,restoreLayout};
}

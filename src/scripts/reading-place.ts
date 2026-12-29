// Shared paragraph numbers are local to one heading. No text leaves the page.
type Place={section:number; sections:number; block:number; blocks:number; part:number; within:number; total:number};
const clamp=(n:number)=>Math.min(1,Math.max(0,n));

export function readingPlace(text:HTMLElement, top:()=>number) {
  const groups:HTMLElement[][]=[[]];
  for(const node of text.children) {
    if(!(node instanceof HTMLElement)||!node.offsetHeight) continue;
    if(node.matches('h2,h3')) groups.push([]);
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
      return {section,sections:groups.length,block,blocks:group.length,
        part:clamp((y-rect.top)/rect.height),within:clamp((y-course.start)/course.height),
        total:clamp((y-box.top)/box.height)};
    }
  }
  function align(place:Place) {
    const group=place.sections===groups.length && groups[place.section];
    const target=group && group.length===place.blocks && group[place.block];
    let y:number;
    if(target) {
      const rect=target.getBoundingClientRect();
      y=rect.top+rect.height*place.part;
    } else {
      const area=group && group.length ? bounds(group) : undefined;
      const box=text.getBoundingClientRect();
      y=area ? area.start+area.height*place.within : box.top+box.height*place.total;
      const note=document.querySelector<HTMLElement>('[data-reading-approximate]');
      if(note) note.hidden=false;
    }
    window.scrollBy({top:y-top(),behavior:'instant'});
  }
  // The translated page can finish applying the reader's font after first paint.
  // Follow layout changes briefly, but never override a user's next action.
  let stop: (()=>void)|undefined;
  function restore(place?:Place) {
    stop?.();
    if(!place) return;
    const input=new AbortController();
    const resize=new ResizeObserver(()=>align(place));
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
    align(place);
  }
  // The fragment is a one-use position, never a request parameter or saved draft.
  document.addEventListener('click',event=>{
    const link=event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-language-switch]');
    if(!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const dest=new URL(link.href);
    if(dest.origin!==location.origin) return;
    if(dest.hash.startsWith('#case-')) {
      // Keep a deep link on entry. Once the reader moves, follow the visible chapter.
      const active=[...text.querySelectorAll<HTMLElement>('[id^="case-"]')]
        .filter(marker=>marker.getBoundingClientRect().top<=top()+12).at(-1);
      if(active && active.getBoundingClientRect().top>=top()-70) {
        dest.hash=active.id;
        link.href=dest.href;
        return;
      }
    } else if(dest.hash && !dest.hash.startsWith('#part-')) return;
    const here=current();
    if(!here || here.total<.005) return;
    dest.hash='reading-place-'+[here.section,here.sections,here.block,here.blocks,
      ...[here.part,here.within,here.total].map(x=>Math.round(x*10000))].join('-');
    link.href=dest.href;
  });
  const fragment=/^#reading-place-((?:\d{1,5}-){6}\d{1,5})$/.exec(location.hash);
  if(fragment) {
    const [section,sections,block,blocks,part,within,total]=fragment[1].split('-').map(Number);
    history.replaceState(history.state,'',location.pathname+location.search);
    const place={section,sections,block,blocks,part:clamp(part/10000),within:clamp(within/10000),total:clamp(total/10000)};
    requestAnimationFrame(()=>restore(place));
  }
  return {current,restore};
}

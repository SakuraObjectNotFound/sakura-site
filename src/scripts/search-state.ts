// Keep typed queries on the current history entry. Only an explicit share puts one in a URL.
export type SearchState = {
  query:string; scope?:string; limit?:number; focus?:number; top?:number;
  filters?:string; task?:string; index?:number; anchor?:string;
};
const transfer = 'desk:search-transition';

export function saveSearch(state: SearchState, url = new URL(location.href)) {
  url.searchParams.delete('q');
  history.replaceState({...history.state, directorySearch:state}, '', url);
}

export function readSearch(): SearchState {
  const url = new URL(location.href);
  let state:SearchState = history.state?.directorySearch ?? {query:''};
  try {
    const next = JSON.parse(sessionStorage.getItem(transfer) || 'null');
    sessionStorage.removeItem(transfer);
    if (next?.path === location.pathname && Date.now() - next.time < 60000 && !history.state?.directorySearch
        && (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type === 'navigate') {
      state = next.state;
    }
  } catch { /* Navigation and browser Back still work without session storage. */ }
  if (url.searchParams.has('q')) {
    state = {query:url.searchParams.get('q') ?? ''};
    if (location.pathname === '/' || location.pathname === '/zh/') {
      state.scope = url.searchParams.get('scope') ?? 'all';
      url.searchParams.delete('scope');
    }
  }
  saveSearch(state,url);
  return state;
}

// Limit a handoff to the expected destination in this tab, including language changes.
export function handOffSearch(selector:string, current:(link:HTMLAnchorElement)=>SearchState,
  allowReset?:()=>boolean) {
  document.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>(selector);
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
        || link.target === '_blank' || link.origin !== location.origin) return;
    const state = current(link);
    try {
      sessionStorage.setItem(transfer, JSON.stringify({state,path:link.pathname,time:Date.now()}));
    } catch {
      if(allowReset && !allowReset())event.preventDefault();
    }
  });
}

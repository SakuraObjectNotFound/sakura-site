import { saveGuestTime } from './guest-reader';
import type { ReaderProfile } from '../data/reader';

export function startReadingClock(article: string, initial: ReaderProfile, changed: () => void) {
  const member = initial.member;
  const epoch = initial.epoch;
  let started = initial.now;
  let visit = crypto.randomUUID().replaceAll('-', '');
  let elapsed = 0;
  let acknowledged = 0;
  let lastTick = performance.now();
  let lastAction = lastTick;
  let lastFlush = lastTick;
  let inView = false;
  let inFlight = false;
  let stopped = false;
  const visible = new Set<Element>();
  const foreground = () => document.visibilityState === 'visible' && document.hasFocus();
  let counting = false;

  function tick() {
    const now = performance.now();
    if (counting) elapsed += Math.max(0, Math.min(now - lastTick, 5000, lastAction + 90000 - lastTick));
    lastTick = now;
    counting = !stopped && inView && foreground() && now - lastAction < 90000;
  }
  function activity() {
    tick();
    lastAction = performance.now();
    counting = inView && foreground() && !stopped;
  }
  const observer = new IntersectionObserver(entries => {
    tick();
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target);
      else visible.delete(e.target);
    }
    inView = visible.size > 0;
    tick();
  });
  document.querySelectorAll('.post-header,.post-body-grid .prose,.reading-article-header,.reading-content,.reading-endnotes').forEach(el => observer.observe(el));

  async function flush(leaving = false) {
    tick();
    const seconds = Math.floor(elapsed / 1000);
    if (seconds <= acknowledged || (inFlight && !leaving)) return;
    const sentVisit = visit;
    lastFlush = performance.now();
    inFlight = true;
    try {
      if (!member) {
        const accepted = await saveGuestTime({epoch, started, visit, article, seconds}, leaving);
        if (!stopped && visit === sentVisit) {
          if (accepted) acknowledged = Math.max(acknowledged, seconds);
          else { stop(false); changed(); }
        }
        return;
      }
      const response = await fetch('/api/community/reader/time', {
        method:'POST', headers:{'Content-Type':'application/json'}, cache:'no-store', keepalive:leaving,
        body:JSON.stringify({member, epoch, started, visit, article, seconds}), signal:AbortSignal.timeout(6500),
      });
      if (stopped || visit !== sentVisit) return;
      if (response.ok) acknowledged = Math.max(acknowledged, seconds);
      else if ([401, 409].includes(response.status)) { stop(false); changed(); }
    } catch { /* The next checkpoint resends the cumulative total. */ }
    finally { if (sentVisit === visit) inFlight = false; }
  }
  function visibility() { tick(); if (!foreground()) void flush(true); else activity(); }
  const listen = new AbortController();
  for (const event of ['scroll','pointerdown','pointermove','keydown','touchstart']) {
    window.addEventListener(event, activity, {passive:true, signal:listen.signal});
  }
  window.addEventListener('focus', visibility, {signal:listen.signal});
  window.addEventListener('blur', visibility, {signal:listen.signal});
  document.addEventListener('visibilitychange', visibility, {signal:listen.signal});
  window.addEventListener('pagehide', () => { void flush(true); }, {signal:listen.signal});
  const clockOrigin = performance.now();
  const timer = window.setInterval(() => {
    tick();
    if (performance.now() - lastFlush >= (member ? 30000 : 5000)) void flush();
    const serverNow = initial.now + Math.floor((performance.now() - clockOrigin) / 1000);
    const expired = serverNow - started >= 172800;
    const checkpointed = acknowledged >= Math.floor(elapsed/1000) && serverNow - started >= 43200;
    if (!inFlight && (expired || checkpointed)) {
      started = serverNow; visit = crypto.randomUUID().replaceAll('-', ''); elapsed = 0; acknowledged = 0;
    }
  }, 1000);
  function stop(save: boolean) {
    if (stopped) return;
    if (save) void flush(true);
    stopped = true;
    clearInterval(timer);
    listen.abort();
    observer.disconnect();
  }
  return stop;
}

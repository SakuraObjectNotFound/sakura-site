import { consentForAds } from '../data/ad-consent.mjs';
import { productionOrigin } from '../data/advertising.mjs';

type Consent = { cmpStatus?:string; eventStatus?:string; tcString?:string; gdprApplies?:boolean };
type Browser = Window & {
  Cookiebot?: { renew():void; withdraw():void; hasResponse:boolean; consent:{ marketing:boolean; method:string } };
  __tcfapi?: (action:string, version:number, callback:(data:Consent, success:boolean) => void) => void;
  adsbygoogle?: { push(entry:object):void; requestNonPersonalizedAds?:number };
};
const win = window as Browser;
const optOut = 'reader:ads-off';
const timeout = 8000;

function blocked() {
  try {
    return localStorage.getItem(optOut) === '1' ||
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  } catch { return true; }
}

// Each document may make at most one request, even if the CMP repeats events.
function loadUnit(slot: HTMLElement, anchor: HTMLElement, allowed: () => boolean) {
  const loader = document.createElement('script');
  loader.async = true;
  loader.crossOrigin = 'anonymous';
  loader.referrerPolicy = 'strict-origin-when-cross-origin';
  loader.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + slot.dataset.client;
  let failed = false;
  const fail = () => { failed = true; slot.hidden = true; };
  const timer = window.setTimeout(fail, timeout);
  loader.onerror = () => { clearTimeout(timer); fail(); };
  loader.onload = () => {
    clearTimeout(timer);
    if (failed || !allowed() || anchor.getBoundingClientRect().top < innerHeight) return;
    const unit = document.createElement('ins');
    unit.className = 'adsbygoogle';
    unit.dataset.adClient = slot.dataset.client;
    unit.dataset.adSlot = slot.dataset.slot;
    unit.style.cssText = 'display:inline-block;width:250px;height:250px';
    slot.append(unit);
    anchor.before(slot);
    slot.hidden = false;
    const observer = new MutationObserver(() => {
      if (unit.dataset.adStatus === 'unfilled') slot.hidden = true;
      if (unit.dataset.adStatus) observer.disconnect();
    });
    observer.observe(unit, { attributes:true, attributeFilter:['data-ad-status'] });
    try {
      const api: NonNullable<Browser['adsbygoogle']> = win.adsbygoogle ||= [];
      api.requestNonPersonalizedAds = 1;
      api.push({});
    } catch { observer.disconnect(); fail(); }
  };
  document.head.append(loader);
}

export function start(root: HTMLElement) {
  const slot = root.querySelector<HTMLElement>('[data-ad-placement]');
  const status = root.querySelector<HTMLElement>('[data-ad-status]')!;
  const zh = document.documentElement.lang.startsWith('zh');
  const say = (cn:string, en:string) => { status.textContent = zh ? cn : en; };
  const validPage = () => location.origin === productionOrigin && location.pathname === root.dataset.page &&
    !location.search && (!slot || (location.hash !== '#community' && !document.querySelector('[data-community],[data-draft-mode]')));
  if (!validPage()) return;

  let consent: Consent | undefined;
  let subscribed = false;
  let requested = false;
  let expired = false;
  let editing = false;
  let withdrawn = false;
  let reloading = false;
  let timer = 0;
  const approved = () => !expired && !withdrawn && !blocked() && validPage() && consentForAds(win.Cookiebot, consent);
  function disable() {
    if (slot) slot.hidden = true;
    // Unload third-party code on revocation, including a script in flight.
    if (requested && !reloading) {
      reloading = true;
      location.reload();
    }
  }
  function unavailable() {
    expired = true;
    say('暂时无法确认广告偏好。广告已关闭，正文可照常阅读。', 'Ad choices are unavailable. Ads are off. You can keep reading.');
    disable();
  }
  function apply() {
    if (withdrawn) return;
    if (!approved()) {
      say('广告已关闭。你可以随时调整偏好。', 'Ads are off. You can change your choices at any time.');
      disable();
      return;
    }
    say('广告偏好已保存。仅指定文章可展示非个性化广告。', 'Choices saved. Selected articles can show non-personalized ads.');
    if (!slot || requested) return;
    const marker = document.getElementById(slot.dataset.adPlacement!);
    const anchor = marker?.closest('p') || marker;
    if (!anchor?.parentElement?.matches('.post-text > .prose') || anchor.nextElementSibling?.tagName !== 'H2') return;
    // Never push content that the reader is already looking at out of view.
    if (anchor.getBoundingClientRect().top < innerHeight || anchor.parentElement.clientWidth < 250) return;
    requested = true;
    loadUnit(slot, anchor, approved);
  }

  function connect() {
    if (subscribed || !win.__tcfapi) return;
    subscribed = true;
    try {
      win.__tcfapi('addEventListener', 2, (data, success) => {
        if (!success || !data || data.cmpStatus === 'error') return unavailable();
        if (data.cmpStatus !== 'loaded' || data.eventStatus === 'cmpuishown') return;
        if (!['useractioncomplete','tcloaded'].includes(data.eventStatus ?? '')) return;
        clearTimeout(timer);
        consent = data;
        if (data.eventStatus === 'useractioncomplete' && !withdrawn) {
          expired = false;
          if (editing && consentForAds(win.Cookiebot, data)) {
            try { localStorage.removeItem(optOut); } catch { return unavailable(); }
          }
          editing = false;
        }
        apply();
      });
    } catch { unavailable(); }
  }
  function stopHere() {
    withdrawn = true;
    clearTimeout(timer);
    say('此浏览器已关闭广告。', 'Ads are turned off in this browser.');
  }
  root.querySelector('[data-ad-manage]')!.addEventListener('click', () => {
    if (!win.Cookiebot) return unavailable();
    editing = true;
    withdrawn = false;
    try { connect(); win.Cookiebot.renew(); } catch { unavailable(); }
  });
  root.querySelector('[data-ad-withdraw]')!.addEventListener('click', () => {
    stopHere();
    try { localStorage.setItem(optOut, '1'); } catch { /* blocked storage already prevents requests */ }
    try {
      if (!win.Cookiebot) return unavailable();
      win.Cookiebot.withdraw();
    } catch {
      say('本站已停止投放。请稍后重新打开偏好，确认服务商撤回状态。', 'Ads stopped here. Reopen settings later to confirm withdrawal with the provider.');
    }
    disable();
  });
  window.addEventListener('storage', e => {
    if (e.key === optOut && e.newValue === '1') { stopHere(); disable(); }
  });
  window.addEventListener('pageshow', e => { if (e.persisted && requested) disable(); });
  window.addEventListener('hashchange', () => { if (!validPage()) disable(); });
  window.addEventListener('CookiebotOnConsentReady', () => {
    connect();
    if (consent && win.Cookiebot?.consent.marketing !== true) disable();
  });
  window.addEventListener('CookiebotOnDecline', () => {
    consent = undefined;
    if (!withdrawn) disable();
  });
  const cmp = document.createElement('script');
  cmp.id = 'Cookiebot';
  cmp.src = 'https://consent.cookiebot.com/uc.js';
  cmp.dataset.cbid = root.dataset.consentId;
  cmp.dataset.framework = 'TCF';
  cmp.dataset.culture = zh ? 'ZH' : 'EN';
  cmp.async = true;
  cmp.onload = connect;
  cmp.onerror = unavailable;
  timer = window.setTimeout(unavailable, timeout);
  document.head.append(cmp);
}

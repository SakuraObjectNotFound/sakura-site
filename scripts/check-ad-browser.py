"""Browser acceptance against a local static build. No HTTP fall-through.

Usage: python scripts/check-ad-browser.py dist --mode {off,on}
"""
import argparse
import json
import mimetypes
import re
import os
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit, unquote

from playwright.sync_api import sync_playwright

ORIGIN = 'https://objectnotfound.top'
SLUGS = ('java-chat-history-replay','java-decoding-scorecard','java-hybrid-search-replay',
         'java-resume-after-crash','java-vector-index-switch')
PAGES = [{'url': ORIGIN + prefix + '/blog/' + slug + '/'} for slug in SLUGS for prefix in ['/zh','']]
assert len(PAGES) == len({r['url'] for r in PAGES}) == 10
NON_PILOT = ('/zh/', '/blog/', '/zh/blog/java-workshop-utf8-bytes/', '/zh/ai/lab/code/', '/zh/reading/231-kong-yiji/', '/tool/', '/zh/forum/', '/zh/account/')
AD = 'ins.adsbygoogle'
MIMES = {
    '.js':'text/javascript', '.mjs':'text/javascript', '.json':'application/json',
    '.html':'text/html', '.css':'text/css', '.svg':'image/svg+xml', '.wasm':'application/wasm',
    '.woff2':'font/woff2'
}

class Isolated:
    def __init__(self, browser, dist, width, **kwargs):
        self.dist = dist
        self.width = width
        self.ctx = browser.new_context(viewport={'width':width,'height':822},
              service_workers='block', **kwargs)
        self.mode = 'waiting'
        self.calls = Counter()
        self.errors = []
        self.page = self.ctx.new_page()
        self.page.set_default_timeout(5000)
        self.page.on('pageerror', lambda e: self.errors.append(str(e)[:140]))
        self.ctx.route('**/*', self.route)
        self.page.route('**/*', self.route)
        if hasattr(self.ctx, 'route_web_socket'):
            self.ctx.route_web_socket('**/*', lambda socket: socket.close())

    def route(self, route):
        req = route.request
        u = urlsplit(req.url)
        if u.netloc != 'objectnotfound.top' or u.scheme != 'https':
            return self.mock(route, u)
        if req.method not in ('GET','HEAD'):
            return route.fulfill(status=204)
        path = unquote(u.path).strip('/')
        p = (self.dist / path).resolve()
        if not p.is_relative_to(self.dist):
            self.errors.append('outside dist')
            return route.abort()
        if p.is_dir(): p = p/'index.html'
        if p.is_file():
            mime = MIMES.get(p.suffix, mimetypes.guess_type(p.name)[0] or 'application/octet-stream')
            if mime.startswith('text/'): mime += '; charset=utf-8'
            return route.fulfill(path=p, content_type=mime)
        if req.resource_type in ('script','document','stylesheet'):
            self.errors.append('missing local ' + u.path[:100])
        return route.fulfill(status=404, content_type='application/json', body='{}')

    def close(self):
        self.ctx.close()

    def read(self, title=None):
        data = self.page.evaluate("""() => {
          const el=document.querySelector('article.post .prose');
          const title=document.querySelector('article.post h1');
          if(!el || !title) return {};
          return { title:title.innerText.trim(), size:el.innerText.length,
            width:el.getBoundingClientRect().width, height:el.getBoundingClientRect().height,
            overflow:document.documentElement.scrollWidth-innerWidth,
            lang:document.documentElement.lang, toc:el.querySelectorAll('h2').length };
        }""")
        msg = self.page.url + ' ' + str((self.width,data,self.errors))
        assert data and data['overflow'] <= 1 and data['size']>600 and data['toc']>=4 and data['width']>200 and data['height']>600, msg
        if title: assert data['title']==title, msg
        assert not self.errors, msg

    def goto(self, url):
        self.page.goto(url, wait_until='load')
        self.page.wait_for_timeout(80)
        assert self.page.url==url, (self.page.url,url)

    def mock(self, route, u):
        self.calls['foreign'] += 1
        return route.abort()

SLOT = '[data-ad-placement]'
MANAGE = '[data-ad-manage]'
WITHDRAW = '[data-ad-withdraw]'
CMP = """
(() => {
  const state = globalThis.__mock;
  const listeners = new Map();
  const tc = {eventStatus:'tcloaded',cmpStatus:'loaded',gdprApplies:true,
    tcString:'local-browser-fixture-only', vendor:{consents:{755:true}},
    purpose:{consents:{1:true,2:true,3:true,4:true,7:true,9:true,10:true}}};
  let data;
  window.__choose = (variant,first=false)=>{
    data = structuredClone(tc);
    data.eventStatus = first ? 'tcloaded' : 'useractioncomplete';
    if(variant==='partial') data.purpose.consents[7]=false;
    if(variant==='vendor') data.vendor.consents[755]=false;
    if(variant==='blank') data.tcString='';
    if(variant==='ui') data.eventStatus='cmpuishown';
    if(variant==='loading') data.cmpStatus='loading';
    if(variant==='outside') data.gdprApplies=false;
    if(variant==='reject') data.vendor.consents[755]=false;
    const chosen = variant!=='waiting' && variant!=='timeout';
    Cookiebot.hasResponse = chosen;
    Cookiebot.consent.marketing = chosen && !['reject','no-marketing'].includes(variant);
    state.choice=variant;
    if(variant==='timeout')return;
    window.dispatchEvent(new Event('CookiebotOnConsentReady'));
    if(chosen)window.dispatchEvent(new Event(Cookiebot.consent.marketing ? 'CookiebotOnAccept':'CookiebotOnDecline'));
    for(const [id,cb] of Array.from(listeners)) cb({...data,listenerId:id},true);
  };
  window.Cookiebot={hasResponse:false,consent:{marketing:false,method:'explicit'},
     renew(){state.renewed++},
     withdraw(){sessionStorage.setItem('mock-withdraw-count','1');window.__choose('reject')}};
  let id=0;
  window.__tcfapi=(cmd,version,cb,arg)=>{
    if(version!==2)throw Error('expected TCF v2');
    if(cmd==='addEventListener'){
      const k=++id;
      listeners.set(k,cb);
      if(data && state.choice!=='timeout')cb({...data,listenerId:k}, true);
    }else if(cmd==='removeEventListener'){cb?.(listeners.delete(arg))}
    else if(cmd==='ping')cb({cmpLoaded:true,cmpStatus:'loaded',gdprApplies:true},true);
    else throw Error('unexpected TCF command '+cmd);
  };
  window.__choose('CHOICE',true);
})();
"""
ADS = """
(() => {
  const state=window.__mock;
  state.loaded++;
  const old=window.adsbygoogle||[];
  const fill=()=>{
    state.filled++;
    if(window.adsbygoogle.requestNonPersonalizedAds!==1) throw Error('missing non-personalized flag');
    const ins=document.querySelector('ins.adsbygoogle');
    if(!ins) throw Error('missing ins when pushed');
    ins.dataset.adStatus='filled';
    ins.textContent='Local ad fixture';
    ins.style.background='#eaeaea';
    ins.style.minHeight='90px';
  };
  window.adsbygoogle={push:fill};
  for(const entry of old)fill();
})();
"""
INIT = """window.__mock = {renewed:0,filled:0,loaded:0,choice:''}"""

class Sandbox(Isolated):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,**kwargs)
        self.page.add_init_script(INIT)

    def mock(self,route,u):
        if u.netloc=='consent.cookiebot.com' and u.path=='/uc.js':
            self.calls['cmp']+=1
            if self.mode=='cmpfail': return route.abort('failed')
            body=CMP.replace('CHOICE',self.mode)
        elif u.netloc=='pagead2.googlesyndication.com' and u.path=='/pagead/js/adsbygoogle.js':
            self.calls['ads']+=1
            if self.mode=='adfail': return route.abort('blockedbyclient')
            if not re.search(r'[?&]client=ca-pub-\d{16}(?:&|$)', '?' + u.query):
                self.errors.append('bad ad client')
            body=ADS
        else:
            self.errors.append('unexpected third party ' + str(u.hostname))
            return super().mock(route,u)
        return route.fulfill(content_type='text/javascript; charset=utf-8',body=body,
                   headers={'Access-Control-Allow-Origin':'*'})

    def empty(self):
        assert self.calls['ads']==0 and not self.page.locator(AD).count() and not self.page.locator(SLOT+':visible').count(), (self.page.url,self.mode,self.calls)
        assert not self.errors, self.errors

    def choose(self,choice):
        self.page.wait_for_function("typeof window.__choose==='function'")
        self.page.evaluate("v=>window.__choose(v)",choice)
        self.page.wait_for_timeout(120)

    def adLayout(self):
        self.page.wait_for_function("window.__mock.filled>0")
        self.page.wait_for_timeout(70)
        assert self.calls['cmp']==1 and self.calls['ads']==1, self.calls
        assert self.page.locator(AD).count()==1 and self.page.locator(SLOT).count()==1
        assert self.page.evaluate("__mock.loaded===1 && __mock.filled===1")
        assert self.page.locator('script[src*="consent.cookiebot.com/uc.js"][data-framework="TCF"]').count()==1
        assert not self.page.locator('[data-community]').count(), self.page.url
        ins=self.page.locator(AD)
        assert ins.is_visible() and ins.get_attribute('data-ad-slot') and ins.get_attribute('data-ad-client')
        ins.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
        self.page.wait_for_timeout(80)
        layout=ins.evaluate("""el=>{
          const box=el.getBoundingClientRect(), area=el.closest('[data-ad-placement]');
          const near=[...document.querySelectorAll('button,a[href],textarea,input,select,summary,[role="button"]')]
            .filter(x=>!area.contains(x) && x.getClientRects().length && getComputedStyle(x).visibility==='visible')
            .map(x=>{const r=x.getBoundingClientRect();return [Math.round(Math.hypot(
               Math.max(0,box.left-r.right,r.left-box.right),Math.max(0,box.top-r.bottom,r.top-box.bottom))),
               x.tagName,String(x.className).slice(0,28)]})
            .sort((x,y)=>x[0]-y[0]);
          return {left:box.left,right:box.right,width:box.width,height:box.height,
            overlap:!!el.closest('button,a,pre,code,form,li,table,details'),nearest:near[0],
            text:area.innerText.slice(0,44)};
        }""")
        assert layout['left']>=0 and layout['right']<=self.width+1 and layout['width']>80 and layout['height']>=80,layout
        assert not layout['overlap'] and layout['nearest'][0]>=16,(self.page.url,layout)
        self.read()
        return layout['nearest'][0]

def run(browser,dist,enabled):
    gaps=[]
    for width in [360,1280]:
        with_cases=Sandbox(browser,dist,width)
        pg=with_cases.page
        for info in PAGES:
            with_cases.calls.clear()
            with_cases.goto(info['url'])
            with_cases.read()
            with_cases.empty()
            if enabled:
                assert with_cases.calls['cmp']==1 and pg.locator(SLOT).count()==1,(pg.url,with_cases.calls)
                assert pg.locator(MANAGE).count()>=1 and pg.locator(WITHDRAW).count()>=1
                with_cases.choose('reject')
                with_cases.empty()
                with_cases.choose('accept')
                gaps.append(with_cases.adLayout())
                with_cases.choose('accept')
                assert with_cases.calls['ads']==1 and pg.evaluate('__mock.filled===1')
            else:
                assert with_cases.calls['cmp']==0 and not pg.locator(SLOT).count()
                assert pg.locator('[data-community]').count() and not pg.locator(MANAGE).count()
        with_cases.close()
        print(width, '10 pilot pages', 'min gap '+str(min(gaps[-10:])) if gaps else 'ads off', flush=True)
    sample=PAGES[0]['url']
    non=Sandbox(browser,dist,360)
    non.mode='accept'
    visits=tuple(ORIGIN+x for x in NON_PILOT)+(sample+'?discussion=1#community',sample+'?q=test')
    for url in visits:
        non.goto(url)
        non.empty()
        assert not non.calls['cmp'],(url,non.calls)
        if 'discussion=1' in url:assert non.page.locator('[data-community]').count()
    non.close()
    print('non-pilot and query exclusions',len(visits),flush=True)
    if not enabled:return
    for mode in ['partial','vendor','blank','loading','ui','no-marketing','outside','reject','cmpfail','adfail','timeout']:
        b=Sandbox(browser,dist,360)
        b.mode=mode
        b.goto(sample)
        p=b.page
        assert b.calls['cmp']==1,(mode,b.calls)
        if mode=='timeout':
            p.wait_for_timeout(8350)
            b.empty()
        if mode=='adfail':
            assert b.calls['ads']==1 and not p.locator(SLOT+':visible').count(),(mode,b.calls)
        else:
            b.empty()
        b.read()
        b.close()
        print('case',mode,'OK',flush=True)
    for url in (sample,ORIGIN+'/privacy/'):
        b=Sandbox(browser,dist,360)
        b.mode='accept'
        b.goto(url)
        p=b.page
        if url==sample: b.adLayout()
        else: b.empty()
        p.locator(MANAGE+':visible').first.click()
        p.wait_for_function('__mock.renewed>0')
        if url==sample:
            with p.expect_navigation(wait_until='load'):
                p.locator(WITHDRAW+':visible').first.click()
            p.wait_for_timeout(110)
            assert p.evaluate("sessionStorage.getItem('mock-withdraw-count')")=='1'
            assert b.calls['ads']==1 and not p.locator(AD).count()
            p.reload(wait_until='load')
            p.wait_for_timeout(90)
            assert b.calls['ads']==1 and not p.locator(AD).count()
            b.read()
        b.close()
    print('manage, withdraw, persistent opt-out OK',flush=True)
    c=Sandbox(browser,dist,390)
    c.mode='accept'
    c.goto(sample)
    c.adLayout()
    assert c.page.locator('[data-ad-discussion]').get_attribute('href')=='?discussion=1#community'
    extra=c.ctx.new_page()
    extra.goto(ORIGIN+'/privacy/')
    with c.page.expect_navigation(wait_until='load'):
        extra.evaluate("localStorage.setItem('reader:ads-off','1')")
    assert not c.page.locator(AD).count() and c.calls['ads']==1
    c.page.locator('[data-ad-discussion]').click()
    c.page.wait_for_url('**/?discussion=1#community')
    assert c.page.locator('[data-community][data-thread="blog:java-chat-history-replay"]').count()==1
    assert c.page.locator('[data-draft-mode=article]').count()==1
    assert c.calls['ads']==1 and not c.page.locator(AD).count()
    c.close()
    print('cross-tab opt-out and original discussion OK',flush=True)
    g=Sandbox(browser,dist,768)
    g.page.add_init_script("Object.defineProperty(navigator,'globalPrivacyControl',{value:true})")
    g.mode='accept'
    g.goto(sample)
    g.empty()
    g.read()
    g.close()
    print('privacy signal OK',flush=True)

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dist',type=Path)
    parser.add_argument('--mode',choices=['on','off','auto'],default='auto')
    args=parser.parse_args()
    dist=args.dist.resolve()
    path=dist/urlsplit(PAGES[0]['url']).path.strip('/')/'index.html'
    assert path.is_file(),path
    detected='data-ad-placement' in path.read_text('utf-8')
    enabled=detected if args.mode=='auto' else args.mode=='on'
    print('dist',dist,'mode',enabled,flush=True)
    with sync_playwright() as pw:
        executable=os.getenv('CHROMIUM_PATH')
        browser=pw.chromium.launch(executable_path=executable,
            channel='msedge' if os.name=='nt' and not executable else None, headless=True,
            proxy={'server':'http://127.0.0.1:9'},
            args=['--disable-background-networking','--disable-quic','--dns-prefetch-disable','--disable-sync','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND'])
        try:
            run(browser,dist,enabled)
        finally:
            browser.close()
if __name__=='__main__':main()

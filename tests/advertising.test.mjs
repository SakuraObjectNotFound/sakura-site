import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productionOrigin, advertising, placementFor, placements } from '../src/data/advertising.mjs';
import { consentForAds } from '../src/data/ad-consent.mjs';

const config = {
  PUBLIC_ADSENSE_MODE: 'pilot',
  PUBLIC_COOKIEBOT_ID: '00000000-0000-4000-8000-000000000001',
  PUBLIC_ADSENSE_SLOT: '1234567890',
};
const bot = { hasResponse:true, consent:{ method:'explicit', marketing:true } };
const tc = {
  eventStatus:'tcloaded', cmpStatus:'loaded', gdprApplies:true, tcString:'example',
  vendor:{ consents:{755:true} }, purpose:{ consents:{1:true,2:true,7:true,9:true,10:true} },
};

test('verification can run alone, and a preview cannot opt into the pilot', () => {
  assert.equal(advertising(productionOrigin, {}), null);
  assert.equal(advertising(productionOrigin, {...config, PUBLIC_ADSENSE_MODE:'off'}), null);
  assert.equal(advertising('https://example.org', config), null);
  assert.equal(advertising('http://objectnotfound.top', config), null);
  assert.equal(advertising(null, config), null);
  for (const invalid of [{PUBLIC_ADSENSE_MODE:'true'}, {PUBLIC_ADSENSE_CLIENT:''}, {PUBLIC_ADSENSE_LANGUAGES:'all'},
    {PUBLIC_ADSENSE_SLOT:'123'}, {PUBLIC_ADSENSE_SLOT:'1" onload='}, {PUBLIC_COOKIEBOT_ID:''}])
    assert.throws(() => advertising(productionOrigin, {...config, ...invalid}));
});

test('pilot is limited to five reviewed articles and separately enabled languages', () => {
  const zh = advertising(productionOrigin, config);
  const both = advertising(productionOrigin, {...config, PUBLIC_ADSENSE_LANGUAGES:'zh,en'});
  assert.equal(Object.keys(placements).length,5);
  for (const [slug,marker] of Object.entries(placements)) {
    assert.equal(placementFor(zh, '/zh/blog/'+slug+'/'),marker);
    assert.equal(placementFor(zh, '/blog/'+slug+'/'),null);
    assert.equal(placementFor(both, '/blog/'+slug+'/'),marker);
    assert.equal(placementFor(both, '/zh/blog/'+slug+'/?from=old'),null);
    assert.equal(placementFor(null, '/zh/blog/'+slug+'/'),null);
  }
  for (const route of ['/zh/blog/other/','/blog/constructor/','/zh/tool/','/play/','/reading/','/privacy/',
    '/zh/ai/lab/code/','/account/','/forum/','/search/','/404.html'])
    assert.equal(placementFor(both,route),null);
});

test('an explicit choice, a loaded CMP and the Google vendor grant are required', () => {
  for (const missing of [null, {}, { ...bot,hasResponse:false },{ ...bot,consent:{method:'implied',marketing:true}}])
    assert.equal(consentForAds(missing,tc),false);
  for (const invalid of [{tcString:''}, {tcString:' '}, {cmpStatus:'loading'}, {eventStatus:'cmpuishown'},
    {vendor:{}}, {gdprApplies:undefined}, {gdprApplies:false}, {purpose:{consents:{1:true}}}])
    assert.equal(consentForAds(bot,{...tc,...invalid}),false);
  assert.equal(consentForAds(bot,tc),true);
  assert.equal(consentForAds(bot,{...tc,eventStatus:'useractioncomplete'}),true);
});

test('publisher restrictions override flexible legal bases, storage always needs consent', () => {
  const flexible = {...tc, vendor:{...tc.vendor,legitimateInterests:{755:true}},
    purpose:{consents:{1:true},legitimateInterests:{1:true,2:true,7:true,9:true,10:true}}};
  assert.equal(consentForAds(bot,flexible),true);
  assert.equal(consentForAds(bot,{...flexible,publisher:{restrictions:{7:{755:1}}}}),false);
  assert.equal(consentForAds(bot,{...tc,publisher:{restrictions:{7:{755:0}}}}),false);
  assert.equal(consentForAds(bot,{...flexible,publisher:{restrictions:{1:{755:2}}}}),false);
  assert.equal(consentForAds(bot,{...flexible,purpose:{...flexible.purpose,consents:{}}}),false);
});


test('outside the TCF region both CMP signals and explicit opt-in must agree', () => {
  const external = {...tc, gdprApplies:false};
  const regions = { gdprApplies:false, ccpaApplies:false, lgpdApplies:false };
  assert.equal(consentForAds({...bot, regulations:regions}, external), true);
  for (const name of Object.keys(regions)) {
    assert.equal(consentForAds({...bot, regulations:{...regions,[name]:true}}, external), false);
    assert.equal(consentForAds({...bot, regulations:{...regions,[name]:undefined}}, external), false);
  }
  assert.equal(consentForAds({...bot, regulations:regions},tc),false);
  assert.equal(consentForAds(bot,{...tc,tcString:42}),false);
});

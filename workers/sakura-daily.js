import { budget } from './sakura-budget.js';
import { chinaDay, collectPrices, summarizePrices } from './sakura-price-check.js';

export async function runDaily(env,now=Date.now(),send=fetch) {
  const day=chinaDay(now);
  const claim=await budget(env,{op:'priceClaim',day});
  if (!claim.ok) return 'already_checked';
  let report;
  try {
    report=await collectPrices({previous:claim.previous,now,send});
  } catch {
    await budget(env,{op:'priceSave',day});
    throw Error('Public price check failed');
  }
  try {
    const {version,mode}=await budget(env,{op:'status'});
    if (env.SEARCH_AI!=='off' && !['local','off'].includes(mode) &&
        env.SAKURA_SILICONFLOW_KEY?.trim() && report.enabled.includes('silicon')) {
      const id='silicon';
      const slot=await budget(env,{op:'reserve',id,version,tokens:6500});
      if (slot.ok) {
        const started=Date.now();
        report.summary=await summarizePrices(report,env,send).catch(()=>'');
        report.summaryState=report.summary ? 'ok' : 'failed';
        await budget(env,{op:'finish',day:slot.day,id,success:!!report.summary,
          reason:'summary',latency:Date.now()-started});
      } else report.summaryState='limited';
    }
  } catch { report.summaryState='failed'; }
  await budget(env,{op:'priceSave',day,report});
  return report.summaryState;
}

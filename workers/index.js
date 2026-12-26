export { SakuraBudget } from './sakura-budget.js';
import { redirectSample } from './redirect-sample.js';
import { publicRead } from './public-reads.js';
import { onRequest } from './community.js';
import { codexEvents } from './codex-events.js';
import { runCollection } from './news-inbox.js';
import { energyIndex, syncEnergy } from './energy-feeds.js';
import { runDaily } from './sakura-daily.js';

const communityPrefix = '/api/community/';

export default {
  async scheduled(controller, env) {
    if (controller.cron === '*/15 * * * *') return syncEnergy(env.NEWS_INBOX,controller.scheduledTime);
    if (controller.cron === '5,20,35,50 * * * *') return runCollection(env.NEWS_INBOX,controller.scheduledTime);
    if (controller.cron === '15 0 * * *') await runDaily(env);
  },
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;
    if (path === '/api/energy') return energyIndex(request, env.NEWS_INBOX);
    if (path === '/api/codex-reset') return codexEvents(request, ctx, env);
    if (path.startsWith('/sakura-data/')) return new Response(null,{status:404});
    if (!path.startsWith(communityPrefix)) {
      const redirect = await redirectSample(request, env.ASSETS);
      return redirect ?? env.ASSETS.fetch(request);
    }

    const backend = env.COMMUNITY_BACKEND;
    const response = await publicRead(request, ctx, () => onRequest({
      request,
      env,
      fetchOrigin: backend ? backend.fetch.bind(backend) : fetch,
    }));
    // First owner visit after a new installation can seed the report before the first cron.
    if (ctx?.waitUntil && request.method==='GET' && path===communityPrefix+'admin/sakura' &&
        response.ok && env.SAKURA_BUDGET) {
      const state=await response.clone().json();
      if (!state.daily?.day) ctx.waitUntil(runDaily(env));
    }
    if (path === communityPrefix + 'health') {
      response.headers.set('X-Sakura-Runtime', 'workers');
    }
    return response;
  },
};

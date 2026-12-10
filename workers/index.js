import { onRequest } from '../functions/api/community/[[path]].js';

const communityPrefix = '/api/community/';

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (!path.startsWith(communityPrefix)) return env.ASSETS.fetch(request);

    const backend = env.COMMUNITY_BACKEND;
    const response = await onRequest({
      request,
      env,
      fetchOrigin: backend ? backend.fetch.bind(backend) : fetch,
    });
    if (path === communityPrefix + 'health') {
      response.headers.set('X-Sakura-Runtime', 'workers');
    }
    return response;
  },
};

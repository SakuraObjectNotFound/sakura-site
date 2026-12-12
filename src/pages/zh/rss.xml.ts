import { isRecord } from '../../data/series.mjs';
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTION_ZH, SITE_TITLE } from '../../consts';
import { postSlug } from '../../utils';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blogZh', ({ data }) => !data.draft)).filter(post => !isRecord(postSlug(post))).sort(
    (a, b) => (b.data.firstPublished ?? b.data.pubDate).valueOf() - (a.data.firstPublished ?? a.data.pubDate).valueOf() || b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: `${SITE_TITLE}（中文）`,
    description: SITE_DESCRIPTION_ZH,
    site: context.site ?? 'https://zhongjiarong.eu.cc',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.firstPublished ?? post.data.pubDate,
      description: post.data.description,
      link: `/zh/blog/${postSlug(post)}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}

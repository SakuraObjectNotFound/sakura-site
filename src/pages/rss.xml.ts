import { isRecord } from '../data/series.mjs';
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { postSlug } from '../utils';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).filter(post => !isRecord(postSlug(post))).sort(
    (a, b) => (b.data.firstPublished ?? b.data.pubDate).valueOf() - (a.data.firstPublished ?? a.data.pubDate).valueOf() || b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site ?? 'https://zhongjiarong.eu.cc',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.firstPublished ?? post.data.pubDate,
      description: post.data.description,
      link: `/blog/${postSlug(post)}/`,
    })),
    customData: '<language>en-us</language>',
  });
}

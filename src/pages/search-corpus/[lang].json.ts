import { getCollection } from 'astro:content';
import { articleHref, type Language } from '../../data/reader';
import { postSlug } from '../../utils';

type Row = { title: string; href: string; date: string; text: string };

function excerpt(description: string, body = '') {
  const plain = body.replace(/<!--[\s\S]*?-->|~~~[\s\S]*?~~~|\x60{3}[\s\S]*?\x60{3}/g, ' ')
    .replace(/<[^>]+>|!\[.*?\]\(.*?\)|https?:\/\/\S+/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#*_\x60>|]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  return (description + ' ' + plain).slice(0, 2400);
}

// Build this offline seed only when preparing a private migration package.
export async function getStaticPaths() {
  if (process.env.SAKURA_SEED !== '1') return [];
  const [posts, translations, readings, translatedReadings] = await Promise.all([
    getCollection('blog', ({ data }) => !data.draft),
    getCollection('blogZh', ({ data }) => !data.draft),
    getCollection('reading'), getCollection('readingZh'),
  ]);
  return (['en', 'zh'] as const).map((lang: Language) => {
    const rows: Row[] = [];
    for (const post of lang === 'zh' ? translations : posts) {
      const { title, description, pubDate, ai } = post.data;
      rows.push({ title, href: articleHref('blog:' + postSlug(post), lang),
        date: (ai?.kind === 'news' ? ai.eventDate : pubDate).toISOString().slice(0, 10),
        text: excerpt(description, post.body) });
    }
    for (const entry of lang === 'zh' ? translatedReadings : readings) {
      const d = entry.data;
      const [title, author, description] = 'title' in d
        ? [d.title, d.byline, d.description] : [d.titleEn, d.bylineEn, d.descriptionEn];
      rows.push({ title, href: articleHref('reading:' + entry.id, lang),
        date: '', text: excerpt(author + ' · ' + description, entry.body) });
    }
    rows.sort((a, b) => a.href.localeCompare(b.href));
    return { params: { lang }, props: { rows } };
  });
}

export function GET({ props }: { props: { rows: Row[] } }) {
  return Response.json(props.rows);
}

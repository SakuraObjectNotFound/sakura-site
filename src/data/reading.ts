import type { CollectionEntry } from 'astro:content';

export const readingShelves = [
  { id: 'technology', en: 'Technology', zh: '技术研究', enNote: 'Follow a Java proposal, a wandering packet or an AI paper back to the source.', zhNote: '跟一份 Java 提案、一个迷路的数据包或一篇 AI 论文回到现场。' },
  { id: 'essays', en: 'Essays', zh: '散文', enNote: 'Join Su Shi for a meal, then take the long way home through modern essays.', zhNote: '去苏轼的饭桌旁坐坐，再沿着现代散文里的小路回家。' },
  { id: 'short-fiction', en: 'Short fiction', zh: '短篇小说', enNote: 'A frog orchestra in one story, a familiar stranger in the next. Strange tales meet modern fiction.', zhNote: '前一篇听青蛙开音乐会，下一篇遇见熟悉的陌生人。从聊斋读到现代短篇。' },
  { id: 'chinese-fables', en: 'Chinese fables', zh: '中国寓言', enNote: 'A farmer waits for a rabbit. Liu Ji’s animals have opinions too. Who gets the last word?', zhNote: '农夫在等兔子，刘基笔下的鸟兽也各有主意。道理留给你来判。' },
] as const;

export type Shelf = (typeof readingShelves)[number];
export type ReadingLanguage = 'en' | 'zh';

type OrderedEntry = { data: { publicDomain: boolean; weight: number } };

export function readingOrder(a: OrderedEntry, b: OrderedEntry) {
  return Number(b.data.publicDomain) - Number(a.data.publicDomain) || a.data.weight - b.data.weight;
}

export function catalogueEntry(entry: CollectionEntry<'reading'>, lang: ReadingLanguage) {
  const d = entry.data;
  const zh = lang === 'zh';
  const excerpt = d.signalZh.includes('节选');
  return {
    href: `${lang === 'zh' ? '/zh' : ''}/reading/${entry.id}/`,
    category: d.category,
    action: d.publicDomain
      ? excerpt ? (zh ? '阅读选段' : 'Read passage') : (zh ? '阅读全文' : 'Read full text')
      : d.category === 'technology' ? (zh ? '阅读文章' : 'Read article') : (zh ? '查看导读' : 'Read guide'),
    alternate: zh ? d.titleEn+' '+d.bylineEn : d.titleZh+' '+d.bylineZh,
    title: lang === 'zh' ? d.titleZh : d.titleEn,
    author: lang === 'zh' ? d.bylineZh : d.bylineEn,
    description: lang === 'zh' ? d.descriptionZh : d.descriptionEn,
    signal: lang === 'zh' ? d.signalZh : d.signalEn,
  };
}

export type CatalogueEntry = ReturnType<typeof catalogueEntry>;

export type ReadingLink = { id: string; title: string };

export function readingPaths<T extends { id: string; data: { category: string; weight: number; publicDomain: boolean } }>(entries: T[], title: (entry: T) => string) {
  return readingShelves.flatMap(shelf => {
    const group = entries.filter(entry => entry.data.category === shelf.id).sort(readingOrder);
    const links = group.map(entry => ({ id: entry.id, title: title(entry) }));
    return group.map((entry, i) => ({
      params: { slug: entry.id },
      props: { entry, previous: links[i - 1], next: links[i + 1] },
    }));
  });
}

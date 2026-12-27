export const boards = [
  { id: 'general', en: 'General', zh: '综合交流', enNote: 'An idea for the site, a stubborn typo or a story from your day? Pull up a chair.', zhNote: '网站哪里别扭，今天碰到什么趣事？搬把椅子聊聊。' },
  { id: 'technology', en: 'Technology', zh: '技术', enNote: 'Bring a Java puzzle, an AI experiment or a storage bill that will not balance.', zhNote: '聊 Java、AI，也可以带一张怎么都对不上的模拟电费单。' },
  { id: 'essays', en: 'Essays', zh: '散文', enNote: 'Which person, place or tiny detail followed you out of the essay?', zhNote: '合上书，哪个人、哪个地方、哪个小细节还跟着你？' },
  { id: 'short-fiction', en: 'Short fiction', zh: '短篇小说', enNote: 'Debate a plot twist or give a character a second hearing.', zhNote: '结尾猜中了吗？也欢迎替故事里的人物多说两句。' },
  { id: 'chinese-fables', en: 'Fables', zh: '中国寓言', enNote: 'Give the rabbit a chance to tell its side of the story.', zhNote: '道理先放一放，给兔子一个发言的机会。' },
] as const;

export function forumHref(lang: 'en' | 'zh', board?: string) {
  const path = lang === 'zh' ? '/zh/forum/' : '/forum/';
  return board ? path + '?board=' + encodeURIComponent(board) : path;
}

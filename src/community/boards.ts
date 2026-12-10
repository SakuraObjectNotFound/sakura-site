export const boards = [
  { id: 'general', en: 'General', zh: '综合交流', enNote: 'Site feedback and other discussions.', zhNote: '站点反馈和日常话题。' },
  { id: 'technology', en: 'Technology', zh: '技术', enNote: 'Java, AI, and engineering tutorials.', zhNote: 'Java、AI 与工程教程。' },
  { id: 'essays', en: 'Essays', zh: '散文', enNote: 'Characters, places, and details from the essays.', zhNote: '聊散文中的人物、地方和细节。' },
  { id: 'short-fiction', en: 'Short fiction', zh: '短篇小说', enNote: 'Discuss stories, characters, and endings.', zhNote: '讨论情节、人物和结尾。' },
  { id: 'chinese-fables', en: 'Fables', zh: '中国寓言', enNote: 'Share readings of the stories and their lessons.', zhNote: '分享对故事和寓意的理解。' },
] as const;

export function forumHref(lang: 'en' | 'zh', board?: string) {
  const path = lang === 'zh' ? '/zh/forum/' : '/forum/';
  return board ? path + '?board=' + encodeURIComponent(board) : path;
}

export const SITE_TITLE = 'Sakura Site';
export const SITE_DESCRIPTION = 'Java tutorials, AI research and practice, a bilingual reading room, browser tools and games by SakuraObjectNotFound.';
export const SITE_DESCRIPTION_ZH = 'SakuraObjectNotFound 的 Java 教程、AI 专栏、中英文阅读室、浏览器工具箱与游戏厅。';

export const AUTHOR = 'SakuraObjectNotFound';
export const GITHUB_URL = 'https://github.com/SakuraObjectNotFound';
export const EMAIL = 'objectnotfound6@gmail.com';

export const sections = [
  { href: '/blog/', zhHref: '/zh/blog/', en: 'Tech Articles', zh: '技术文章' },
  { href: '/ai/', zhHref: '/zh/ai/', en: 'AI Desk', zh: 'AI 专栏' },
  { href: '/reading/', zhHref: '/zh/reading/', en: 'Reading Room', zh: '阅读室' },
  { href: '/forum/', zhHref: '/zh/forum/', en: 'Forum', zh: '论坛' },
  { href: '/tool/', zhHref: '/tool/', en: 'Toolbox', zh: '工具箱' },
  { href: '/play/', zhHref: '/play/', en: 'Arcade', zh: '游戏厅' },
  { href: '/about/', zhHref: '/zh/about/', en: 'About', zh: '关于' },
] as const;

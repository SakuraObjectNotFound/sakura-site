export const SITE_TITLE = 'objectnotfound';
export const SITE_DESCRIPTION = 'Come for a Java bug, stay for AI experiments, a bilingual story and the last move that might finally make 2048. A site by objectnotfound.';
export const SITE_DESCRIPTION_ZH = '在 objectnotfound 查一个 Java 报错，顺便跑个 AI 实验、读篇双语小说，再想想 2048 那一步到底该往哪边滑。';

export const AUTHOR = SITE_TITLE;
export const GITHUB_URL = 'https://github.com/SakuraObjectNotFound';
export const EMAIL = 'objectnotfound6@gmail.com';

export const sections = [
  { href: '/blog/', zhHref: '/zh/blog/', en: 'Tech Articles', zh: '技术文章' },
  { href: '/ai/', zhHref: '/zh/ai/', en: 'AI Desk', zh: 'AI 专栏' },
  { href: '/reading/', zhHref: '/zh/reading/', en: 'Reading Room', zh: '阅读室' },
  { href: '/forum/', zhHref: '/zh/forum/', en: 'Forum', zh: '论坛' },
  { href: '/tool/', zhHref: '/zh/tool/', en: 'Toolbox', zh: '工具箱' },
  { href: '/play/', zhHref: '/zh/play/', en: 'Arcade', zh: '游戏厅' },
  { href: '/about/', zhHref: '/zh/about/', en: 'About', zh: '关于' },
] as const;

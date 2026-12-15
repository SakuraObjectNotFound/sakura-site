export const sections = {
  news: { zh: 'AI 情报', en: 'AI Intelligence', intro: { zh: '发布会的掌声散了，论文、公告和发行包还在。沿事件日期翻回去，看看那天到底改了什么。', en: 'After the applause, the papers, announcements and release files remain. Go back to the date and see what actually changed.' } },
  glossary: { zh: 'AI 术语学习', en: 'AI Glossary', intro: { zh: '把一个听起来很贵的词，讲到午饭时能跟同事说清楚。先看小例子，篇末有道自测题。', en: 'Take one expensive-sounding term and explain it over lunch. A small example gets you started and a question checks your work.' } },
  handbook: { zh: 'AI 粉皮书', en: 'AI Pink Book', intro: { zh: '明天就要交差，今天该让 AI 帮哪一步？每篇挑一个工作决定，连同方法和适用条件一起摊开。', en: 'Deadline tomorrow. Which step could AI help with today? Borrow a method and check when it fits.' } },
  lab: { zh: 'AI 实训室', en: 'AI Practice Lab', intro: { zh: '先把参考答案盖住。拿题里的输入试一回，再看看自己和参考答案从哪一步开始各走各的。', en: 'Cover the answer key. Try the supplied inputs, then find the first place your approach took a different turn.' } },
  roles: { zh: '岗位能力对标', en: 'Role Skills', intro: { zh: '简历上写着“熟悉”，手里能交出什么？挑个岗位，按验收条件做一份能给同事看的成果。', en: 'What does “proficient” look like on a colleague’s desk? Pick a role and make something that passes its acceptance checks.' } },
  guides: { zh: '使用教程', en: 'Practical Guides', intro: { zh: '挑件最不想重复做的事。试着改一句提示词、找一份资料，或把工具接进来，看看能省几步。', en: 'Pick a chore you’re tired of repeating. Try a clearer prompt, a better search or a tool call and count the steps you save.' } },
} as const;

export type Section = keyof typeof sections;
type DeskEntry = { kind: 'news' | 'guide' | 'glossary' | 'handbook' | 'lab' | 'roles' };
export const sectionOf = (entry: DeskEntry): Section => entry.kind === 'guide' ? 'guides' : entry.kind;

export const sections = {
  news: { zh: 'AI 情报', en: 'AI Intelligence', intro: { zh: '从原始公告、研究论文和软件发行包追踪变化。按事件日期查阅，每篇附当时可用的资料。', en: 'Follow changes through announcements, research papers and published software releases. Entries are filed by event date and link to contemporary sources.' } },
  glossary: { zh: 'AI 术语学习', en: 'AI Glossary', intro: { zh: '用小例子学会一个术语，再用文末的问题检查自己能否解释它。', en: 'Learn a term through a small example, then use the closing question to check your understanding.' } },
  handbook: { zh: 'AI 粉皮书', en: 'AI Pink Book', intro: { zh: '一本面向日常工作的 AI 手册。每篇从一个具体决定写起，给出可借用的工作方法与适用条件。', en: 'A field guide to everyday decisions about AI. Each chapter follows one decision and explains when its method applies.' } },
  lab: { zh: 'AI 实训室', en: 'AI Practice Lab', intro: { zh: '从练习里的输入开始，先自己作答，再对照参考结果找出差异。', en: 'Start with the supplied inputs, work through the exercise and compare your result with the reference.' } },
  roles: { zh: '岗位能力对标', en: 'Role Skills', intro: { zh: '按岗位挑一份任务，用交付物、验收条件和复盘问题检查自己的能力。', en: 'Choose a role, produce a work sample and check it against the acceptance criteria.' } },
  guides: { zh: '使用教程', en: 'Practical Guides', intro: { zh: '从提示词、资料检索或工具连接入手，在自己的任务中复用教程的步骤。', en: 'Try a prompt, a retrieval workflow or a tool connection, then adapt the steps to a task of your own.' } },
} as const;

export type Section = keyof typeof sections;
type DeskEntry = { kind: 'news' | 'guide' | 'glossary' | 'handbook' | 'lab' | 'roles' };
export const sectionOf = (entry: DeskEntry): Section => entry.kind === 'guide' ? 'guides' : entry.kind;

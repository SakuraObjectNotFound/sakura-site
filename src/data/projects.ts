export type Project = {
  name: string;
  description: string;
  descriptionZh?: string;
  status: 'In progress' | 'Planned' | 'Released';
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'spring-boot-rag-pgvector',
    description:
      'Give the model an open-book exam. Spring Boot and Spring AI ask pgvector for the right tenant’s notes before it answers.',
    descriptionZh:
      '给模型安排一场开卷考。Spring Boot 和 Spring AI 先让 pgvector 找出当前租户的资料，再请模型作答。',
    status: 'Released',
    tags: ['Spring AI', 'pgvector', 'RAG'],
    href: 'https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector',
  },
  {
    name: 'objectnotfound · site',
    description: 'The source of this very page, the forum and a bilingual library. Follow the Astro code far enough and you’ll find an arcade.',
    descriptionZh: '你正在看的页面就住在这里。顺着 Astro 源码逛一圈，能遇见双语书架、论坛、工具箱，还有一间游戏厅。',
    status: 'Released',
    tags: ['Astro', 'Workers', 'Python', 'SQLite'],
    href: 'https://github.com/SakuraObjectNotFound/sakura-site',
  },
  {
    name: 'objectnotfound · GitHub',
    description: 'Object found. Meet the person behind the handle, browse selected writing and code, or get in touch.',
    descriptionZh: '这次 Object 找到了。顺着 GitHub 主页，能找到写这些文章的人、能跑的示例和联系我的办法。',
    status: 'Released',
    tags: ['GitHub', 'Markdown'],
    href: 'https://github.com/SakuraObjectNotFound/SakuraObjectNotFound',
  },
];

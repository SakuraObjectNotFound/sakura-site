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
      'A minimal Spring Boot + Spring AI + pgvector example that adds retrieval-augmented answers to an existing service.',
    descriptionZh:
      '最小可运行的 Spring Boot + Spring AI + pgvector 示例：给现有服务加上基于检索的回答。',
    status: 'Released',
    tags: ['Spring AI', 'pgvector', 'RAG'],
    href: 'https://github.com/SakuraObjectNotFound/spring-boot-rag-pgvector',
  },
  {
    name: 'objectnotfound · site',
    description: 'The Astro site, bilingual collections, browser tools and games, and the community service.',
    descriptionZh: 'Astro 主站、中英文内容、浏览器工具和游戏，以及论坛与阅读偏好服务。',
    status: 'Released',
    tags: ['Astro', 'Workers', 'Python', 'SQLite'],
    href: 'https://github.com/SakuraObjectNotFound/sakura-site',
  },
  {
    name: 'objectnotfound · GitHub',
    description: 'My GitHub profile, with selected writing, example code and contact details.',
    descriptionZh: 'GitHub 个人主页，整理代表文章、示例代码与联系方式。',
    status: 'Released',
    tags: ['GitHub', 'Markdown'],
    href: 'https://github.com/SakuraObjectNotFound/SakuraObjectNotFound',
  },
];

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
    name: 'spring-ai-tool-calling',
    description:
      'Examples of exposing Spring services as LLM tools with validation, logging, and guardrails.',
    descriptionZh:
      '把 Spring 服务暴露成 LLM 工具的示例：参数校验、日志、权限与防护。',
    status: 'Planned',
    tags: ['Spring AI', 'Tool calling'],
  },
  {
    name: 'wechat-miniprogram-ai-backend',
    description:
      'Architecture notes and a small backend for WeChat mini programs that talk to LLMs safely.',
    descriptionZh:
      '微信小程序接 LLM 的后端架构与小示例：登录、限流、流式输出与内容审核。',
    status: 'Planned',
    tags: ['WeChat', 'Spring Boot', 'LLM'],
  },
];

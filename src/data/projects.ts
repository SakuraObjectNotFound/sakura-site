export type Project = {
  name: string;
  description: string;
  status: 'In progress' | 'Planned' | 'Released';
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    name: 'spring-boot-rag-pgvector',
    description:
      'A minimal Spring Boot + Spring AI + pgvector example that adds retrieval-augmented answers to an existing service.',
    status: 'In progress',
    tags: ['Spring AI', 'pgvector', 'RAG'],
  },
  {
    name: 'spring-ai-tool-calling',
    description:
      'Examples of exposing Spring services as LLM tools with validation, logging, and guardrails.',
    status: 'Planned',
    tags: ['Spring AI', 'Tool calling'],
  },
  {
    name: 'wechat-miniprogram-ai-backend',
    description:
      'Architecture notes and a small backend for WeChat mini programs that talk to LLMs safely.',
    status: 'Planned',
    tags: ['WeChat', 'Spring Boot', 'LLM'],
  },
];

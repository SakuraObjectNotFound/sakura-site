// Editorial order within a shelf. Keep the catalogue and article footer in sync.
const shelves = {
  glossary: [
    'ai-token-count-chinese-signs','ai-context-and-examples','ai-embedding-lost-glove',
    'ai-search-to-answer','ai-hallucination-ferry-notice','ai-attention-three-microphones',
    'ai-temperature-seven-tickets','ai-finetuning-bindery-slips','ai-multimodal-price-tag-coordinates',
    'ai-quantization-eight-marks','ai-skill-to-arguments'
  ],
  handbook: [
    'ai-interview-unclear-audio','ai-call-summary-audit','ai-training-glossary',
    'ai-customer-table-sample','ai-monthly-report-snapshot','ai-review-return-escalate',
    'ai-pilot-notebook','ai-model-switch-twenty-cases','astra-porting-negative-minutes'
  ],
  roles: [
    'ai-search-product-acceptance','ai-qa-replay-out-of-order','ai-data-late-returns',
    'ai-ops-sampling-support-answers','ai-java-bounded-export-queue','ai-support-trace-a-missing-curve',
    'ai-implementation-point-handover','ai-technical-writer-first-run',
    'ai-joint-review','review-agent-reproduction-card','agent-repository-change-plan'
  ],
  prompts: [
    'ai-prompt-clarify-photo-complaint','ai-prompt-acceptance','ai-prompt-meeting-action-withdrawn',
    'ai-prompt-smallest-acceptance-case','ai-prompt-contract-version-text','ai-image-local-edit-checklist'
  ],
  history: [
    'ai-guide-history-model-to-tool','ai-history-2017-transformer','ai-history-2020-rag','ai-history-2022-instructgpt'
  ]
};
const byId=new Map(Object.entries(shelves).flatMap(([key,slugs])=>slugs.map((slug,index)=>
  [slug,{key,index,slugs,href:key==='history'||key==='prompts'?'guides/#'+key:key+'/'}] as const)));
export function readingOrder(slug:string){return byId.get(slug)}
export function readingRank(slug:string){return readingOrder(slug)?.index??Number.MAX_SAFE_INTEGER}

export const labSteps:Record<string,string>={
  'ai-token-count-chinese-signs':'context-fit','ai-embedding-lost-glove':'cosine',
  'ai-temperature-seven-tickets':'softmax','ai-search-product-acceptance':'topk',
  'ai-model-switch-twenty-cases':'paired-pass','ai-call-summary-audit':'field-check',
  'ai-history-2020-rag':'recall'
};

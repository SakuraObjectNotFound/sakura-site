import { labSteps } from './ai-reading-order';

export function resourcePractice(slug:string,tasks:readonly {article?:string;id:string}[]) {
  if(slug==='field-notes-ai-wheel') {
    return '/labs/ai-wheel/?case=ai-wheel-accelerate-1-13-0&with=ai-wheel-accelerate-1-16-0#inspect';
  }
  const direct=practiceLink(slug);
  if(direct) return direct;
  const task=tasks.find(row=>row.article===slug);
  return task ? '/ai/lab/code/#'+task.id : '';
}

export const library = {
  zh:'AI 资料库', en:'AI Library',
  intro: {
    zh:'用中英文搜标题、术语或来源。想动手试一次，可以只看带练习的资料。',
    en:'Search titles, terms and sources in English or Chinese. Filter for hands-on exercises to try an idea.'
  }
};

export const terms: Record<string, [string,string,string,string]> = {
  'ai-token-count-chinese-signs':['词元 Token','Token','模型把文本切成的小片段。同一句话换个分词器，片段数可能不同。','A unit of text the model processes. Different tokenizers can split the same sentence differently.'],
  'ai-context-and-examples':['上下文窗口','Context window','一次请求能容纳的词元上限。放入长示例前，先给回复留出空间。','The token budget for a request. Reserve room for the answer before adding long examples.'],
  'ai-embedding-lost-glove':['向量嵌入','Embedding','把内容表示成一组数字，用距离或相似度找出意思接近的内容。','A numerical representation you can compare to find related content.'],
  'ai-search-to-answer':['检索增强生成 RAG','Retrieval-augmented generation (RAG)','先找相关材料，再让模型据此作答。找漏一条规则就可能答错。','Retrieve material before asking the model to answer. Missing one rule can change the answer.'],
  'ai-hallucination-ferry-notice':['幻觉','Hallucination','模型生成了看似可信、实际与事实冲突或缺乏依据的内容。','A plausible statement generated without support or in conflict with the facts.'],
  'ai-attention-three-microphones':['注意力机制','Attention','处理当前位置时，模型按相关程度给不同位置的信息分配权重。','A way to weight information from different positions when processing the current one.'],
  'ai-temperature-seven-tickets':['采样温度','Temperature','调节选词时概率分布的集中程度。降低温度不能保证事实正确。','Controls how concentrated the sampling probabilities are. Lower values do not guarantee accuracy.'],
  'ai-finetuning-bindery-slips':['微调','Fine-tuning','用一批示例继续训练，让已有模型更适应特定任务。','Further training on examples to adapt an existing model to a task.'],
  'ai-multimodal-price-tag-coordinates':['多模态','Multimodality','在同一任务里处理图像、文字或声音等不同类型的信息。','Working with more than one form of input or output, such as images, text or sound.'],
  'ai-quantization-eight-marks':['量化','Quantization','用较少的数值刻度表示权重等数据，节省空间，也可能引入误差。','Represent values such as weights with fewer levels to save space, at the cost of some rounding error.'],
  'ai-skill-to-arguments':['工具调用','Tool calling','把一句请求变成工具名和参数。执行前还要检查参数和权限。','Turn a request into a tool name and arguments. Check both inputs and permissions before execution.'],
};

const handsOn:Record<string,string> = {
  'ai-shopping-list-wednesday':'#article-exercise',
  'langchain4j-mcp-unfinished-list':'#article-exercise',
  'ai-prompt-acceptance':'#mail-lab',
  'ai-search-to-answer':'#retrieval',
  'ai-context-and-examples':'#experiment',
  'ai-joint-review':'#experiment',
};
export function practiceLink(slug:string) {
  if(handsOn[slug]) return '/blog/'+slug+'/'+handsOn[slug];
  if(['ai-lab-schedule-timezone','ai-lab-ranking-by-hand','ai-lab-separate-shape-evidence'].includes(slug))
    return '/ai/lab/#quiz-'+slug.slice('ai-lab-'.length);
  if(labSteps[slug]) return '/ai/lab/code/#'+labSteps[slug];
  return '';
}
export function publisher(value:string) {
  return value.toLowerCase()==='langchain4j' ? 'LangChain4j' : value==='onnx' ? 'ONNX' : value;
}

export function newsSources(news:{publisher:string;source:string}) {
  if (news.publisher==='OpenAI · Google' && news.source==='https://openai.com/index/introducing-gpt-live-1-2') {
    return [
      {name:'OpenAI',url:news.source},
      {name:'Google',url:'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/'},
    ];
  }
  return [{name:publisher(news.publisher),url:news.source}];
}

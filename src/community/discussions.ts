export const discussions = [
  {
    slug: 'ai-research-2612-03907', date: '2026-12-02', source: 'https://arxiv.org/abs/2612.03907v1',
    zh: { title: '两个模型参数量相同，怎样比较一次回答的成本？', detail: 'Recurloop 让同一组权重反复上场。上线验收只给两张选票，首字延迟、整段耗时和回答质量，你投给谁？' },
    en: { title: 'How would you compare two models with the same parameter count?', detail: 'Recurloop gives the same weights several turns on stage. You get two votes for a launch review. Which of time to first token, total latency and answer quality get yours?' },
  },
  {
    slug: 'ai-research-2612-02428', date: '2026-12-01', source: 'https://arxiv.org/abs/2612.02428v1',
    zh: { title: '让模型拍一段视频，你会先定镜头还是先给参考图？', detail: '请视频模型倒杯茶，怎么才能让茶进杯子、镜头也别乱跑？读完这篇综述，挑出你会亲自指定的动作和画面细节。' },
    en: { title: 'Would you give a video model a camera path or a reference image first?', detail: 'Ask a video model to pour tea. How do you keep the tea in the cup and the camera on cue? Pick the movements and scene details you would direct yourself after reading the survey.' },
  },
] as const;

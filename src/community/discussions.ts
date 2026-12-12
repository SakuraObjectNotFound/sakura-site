export const discussions = [
  {
    slug: 'ai-research-2612-03907', date: '2026-12-02', source: 'https://arxiv.org/abs/2612.03907v1',
    zh: { title: '两个模型参数量相同，怎样比较一次回答的成本？', detail: 'Recurloop 在推理时重复使用同一组权重。假如你负责上线，会从首字延迟、整段耗时和回答质量中选哪两个作为验收指标？' },
    en: { title: 'How would you compare two models with the same parameter count?', detail: 'Recurloop reuses weights during inference. If you were deploying it, which two measures would you start with: time to first token, total latency or answer quality?' },
  },
  {
    slug: 'ai-research-2612-02428', date: '2026-12-01', source: 'https://arxiv.org/abs/2612.02428v1',
    zh: { title: '让模型拍一段视频，你会先定镜头还是先给参考图？', detail: '这篇综述讨论了怎样向视频模型描述场景。以一段倒茶的镜头为例，哪些动作和画面细节必须由你指定？' },
    en: { title: 'Would you give a video model a camera path or a reference image first?', detail: 'A survey looks at ways to specify a scene before rendering it. For a shot of someone pouring tea, which movements and visual details would you want to set yourself?' },
  },
] as const;

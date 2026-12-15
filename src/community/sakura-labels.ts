export type SakuraRoute = { provider?: string; role?: string; model?: string; helper?: string; routing?: string };

export function sakuraLabels(zh:boolean) {
  const t = (a:string,b:string) => zh ? a : b;
  const roles:Record<string,string> = {
    draw:t('生成图片','Image generation'), transcribe:t('语音转文字','Transcription'),
    ocr:t('图片转文字','OCR'), vision:t('看图提问','Image Q&A'),
    chat:t('日常问答','Everyday questions'), translate:t('翻译','Translation'), write:t('写作润色','Writing and editing'),
    code:t('编程排错','Coding and debugging'), reason:t('分析推理','Analysis and reasoning'),
    research:t('资料检索','Research'), review:t('评论审核','Comment review'), reply:t('回复草稿','Draft replies'),
  };
  const names:Record<string,string> = {
    auto:t('自动路由 · 规则与 Qwen','Auto routing · Rules and Qwen'), rules:t('快速规则','Rules only'), glm:'Cloudflare · GLM-4.7-Flash', gemma:'Cloudflare · Gemma 4 26B',
    zai:'Z.ai · GLM-4.7-Flash', zhipu:t('智谱 · GLM-4.7-Flash','Zhipu · GLM-4.7-Flash'),
    silicon:'SiliconFlow', sfQwen:'SiliconFlow', sfGlm:'SiliconFlow', sfZ1:'SiliconFlow', sfR1:'SiliconFlow', sfQwen35:'SiliconFlow',
    google:'Gemini 3.1 Flash-Lite', site:t('本站信息','Site information'),
    clock:t('日期和时间','Date and time'), weather:'Open-Meteo', notice:t('提示','Note'),
    local:t('GCP · 站内检索','GCP · Library search'), off:t('关闭 Sakura','Turn off Sakura'), sources:t('仅展示资料','Sources only'),
  };
  const name = (id:string,model?:string) => id==='deepseek' ? 'DeepSeek · '+model : (names[id] === 'SiliconFlow' || id.startsWith('sf')) && model ? 'SiliconFlow · ' + model : names[id] || 'Sakura';
  const describe = (a:SakuraRoute) => [roles[a.role || ''], a.provider && name(a.provider,a.model), a.helper].filter(Boolean).join(' · ');
  const tags:Record<string,string[]> = {
    glm:[t('资料引用','Sources'),t('审核','Review')], gemma:[t('写作','Writing'),t('翻译','Translation'),t('回复','Replies')],
    zhipu:[t('编程','Code'),t('排错','Debugging')], zai:[t('推理','Reasoning'),t('方案比较','Comparison')],
    sfZh:[t('中文相似度','Chinese similarity')], sfEn:[t('英文相似度','English similarity')],
    sfRank:[t('资料重排','Reranking')], sfMulti:[t('跨语言检索','Multilingual search')],
    sfDraw:[roles.draw], sfOCR:[roles.ocr], sfSpeech:[roles.transcribe],
    sfGsr:[t('整理转写 · 12 月 25 日停用','Clean transcription · retires Dec 25')],
    silicon:[t('意图识别','Routing'),t('日常问答','Chat'),t('双语','Bilingual')], sfQwen:[t('翻译','Translation'),t('改写','Rewriting')],
    sfZ1:[t('逻辑推理','Reasoning'),t('数学','Math')], sfR1:[t('编程排错','Debugging'),t('算法','Algorithms')],
    sfQwen35:[roles.vision,t('资料问答','Source Q&A'),t('多语言','Multilingual')],
    sfGlm:[t('中文写作','Chinese writing'),t('摘要','Summaries')], google:[t('多语言','Multilingual'),t('短答','Short answers')],
    local:[t('订阅更新','Feeds'),t('无模型推理','No AI')],
  };
  const routing:Record<string,string> = {
    qwen:t('Qwen 分流','Routed by Qwen'), rules:t('快速规则','Rules only'),
    fallback:t('模型分流不可用，已用规则','Rules used after router fallback'),
    fixed:t('固定任务','Fixed task'), manual:t('手动指定','Manual selection'),
  };
  return {roles,name,describe,tags,routing};
}

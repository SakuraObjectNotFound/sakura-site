export type SakuraRoute = { provider?: string; role?: string; model?: string };

export function sakuraLabels(zh:boolean) {
  const t = (a:string,b:string) => zh ? a : b;
  const roles:Record<string,string> = {
    chat:t('日常问答','Everyday questions'), translate:t('翻译','Translation'), write:t('写作润色','Writing and editing'),
    code:t('编程排错','Coding and debugging'), reason:t('分析推理','Analysis and reasoning'),
    research:t('资料检索','Research'), review:t('评论审核','Comment review'), reply:t('回复草稿','Draft replies'),
  };
  const names:Record<string,string> = {
    auto:t('自动分工','Route by task'), glm:'Cloudflare · GLM-4.7-Flash', gemma:'Cloudflare · Gemma 4 26B',
    zai:'Z.ai · GLM-4.7-Flash', zhipu:t('智谱 · GLM-4.7-Flash','Zhipu · GLM-4.7-Flash'),
    silicon:'SiliconFlow', google:'Gemini 3.1 Flash-Lite', site:t('本站信息','Site information'),
    clock:t('日期和时间','Date and time'), weather:'Open-Meteo', notice:t('提示','Note'),
    local:t('GCP 本地服务','GCP local service'), off:t('关闭 Sakura','Turn off Sakura'), sources:t('仅展示资料','Sources only'),
  };
  const name = (id:string,model?:string) => id === 'silicon' && model ? 'SiliconFlow · ' + model : names[id] || 'Sakura';
  const describe = (a:SakuraRoute) => [roles[a.role || ''], a.provider && name(a.provider,a.model)].filter(Boolean).join(' · ');
  return {roles,name,describe};
}

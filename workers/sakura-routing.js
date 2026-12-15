import { commandText, intent, translationRequest, composing, programRequest } from './sakura-tools.js';
import { redact, isSilicon } from './sakura-models.js';
import { group } from './sakura-budget.js';

// Preferences only reorder these lists. Staff tasks have a separate allowlist in providers() too.
const defaults = {
  chat:      ['silicon', 'glm', 'gemma', 'zhipu', 'zai', 'sfGlm', 'sfQwen35', 'sfQwen', 'google', 'sfZ1', 'sfR1'],
  translate: ['sfQwen', 'gemma', 'silicon', 'sfQwen35', 'glm', 'google', 'zai', 'zhipu', 'sfGlm', 'sfZ1', 'sfR1'],
  write:     ['sfGlm', 'gemma', 'glm', 'silicon', 'sfQwen', 'sfQwen35', 'zhipu', 'zai', 'google', 'sfZ1', 'sfR1'],
  code:      ['sfR1', 'zhipu', 'glm', 'zai', 'sfGlm', 'gemma', 'silicon', 'sfZ1', 'google', 'sfQwen', 'sfQwen35'],
  reason:    ['sfZ1', 'zai', 'sfR1', 'glm', 'zhipu', 'gemma', 'google', 'silicon', 'sfGlm', 'sfQwen', 'sfQwen35'],
  research:  ['sfQwen35', 'glm', 'gemma', 'zhipu', 'zai', 'silicon', 'google', 'sfGlm', 'sfQwen', 'sfZ1', 'sfR1'],
  review:    ['glm', 'gemma'],
  reply:     ['gemma', 'glm'],
};

const comparison = /对比|比较|区别|权衡|优缺点|异同|哪个更|哪种更|利弊|取舍|\b(?:compare|comparison|versus|vs|trade-?offs?|pros and cons|difference between)\b/i;
const editing = /改得|起.{0,6}标题|\b(?:haiku|poem|friendlier|headline|announcement)\b|润色|改写|校对|改成.{0,8}(语气|风格)|总结(?:一下)?(?:以下|下面|这段)|(?:概括|总结|汇总|梳理).{0,8}(?:材料|文本|这篇|这段|下文)|扩写|缩写|压缩成|\b(?:rewrite|edit|paraphrase|proofread|summari[sz]e)\b/i;
const coding = /(?:调用|接入|对接|请求|如何给).{0,16}(?:API|接口)|怎么修|写.{0,8}方法|代码|编程|编译|报错|异常栈|堆栈|空指针|死锁|调试|排查|单元测试|正则|脚本|函数|慢查询|(?:写|实现|优化|修复).{0,14}(?:接口|算法|程序(?!员)|组件)|\x60{3}|\b(?:code|coding|debug|debugging|traceback|stack trace|exception|regex|sql|function|script|unit tests?|refactor|implement|compile|syntaxerror|typeerror|javascript|python|null pointer|this print)\b|(?:写|实现|示例|示范|用|优化|\bwrite\b|\busing\b).{0,28}(?:java|python|golang|rust|typescript|c\+\+|shell|spring boot)/i;
const drafting = /(?:写|拟|起草|创作|编).{0,12}(?:文章|信|诗|故事|文案|邮件|介绍|稿|段|篇|简历|标题|小说|通知|评论|回复|总结|大纲|祝福)|造句|\b(?:write|compose|draft)\b/i;
const analysis = /算一算|求[ ]?[xyz]|\d\s*[x-z]?\s*[+\-*\/]\s*\d|\b(?:cheaper|costs less)\b|\d\s*(?:加|减|乘以?|除以?)\s*\d|推理|推导|计算(?!机)|解方程|证明|方案设计|分析.{0,12}(?:原因|方案|影响)|\b(?:derive|prove|calculate|solve|analy[sz]e)\b/i;

// No model call for classification. Only the authenticated task mode can route a stored comment.
export function classify(data) {
  if (data.mode === 'review' || data.mode === 'reply') return {role:data.mode, goal:'staff'};
  const q = commandText(data.question);
  const goal = intent(q);
  if (goal === 'site' || goal === 'live') return {role:'research',goal};
  if (programRequest.test(q)) return {role:'code',goal:'general'};
  if (/^(?:什么是|什么叫|what (?:is|does)|explain\b|为什么|能.*讲讲|怎么写一?篇|why\b)/i.test(q) && !translationRequest.test(q) &&
      !/具体|程序|报错|报异常|这段|怎么修|对比|区别|比较|this (?:print|code|function|error)|javascript|python|java\b|difference|(?:the )?latest|most recent|本站/i.test(q))
    return {role:'chat',goal:goal === 'general' ? 'search' : goal};
  // Route the requested output, not a topic like Python in a request for a story.
  if (translationRequest.test(q)) return {role:'translate',goal:'general'};
  if (editing.test(q) || composing.test(q)) return {role:'write',goal:'general'};
  if (comparison.test(q) && !/^(?:写|实现|编写|write\b|implement\b)/i.test(q))
    return {role:'reason',goal:'general'};
  if (coding.test(q)) return {role:'code',goal:'general'};
  if (analysis.test(q) || comparison.test(q)) return {role:'reason',goal:'general'};
  if (drafting.test(q)) return {role:'write',goal:'general'};
  // Short factual questions may match a work or article even without a site keyword.
  return {role:'chat',goal};
}

export const byTask = mode => mode === 'auto' || mode === 'rules';

// A masked excerpt can select a public task only. Respect saved opt-outs before classification.
export async function planQuestion(data, permit, probe, classifyText) {
  const plan = classify(data);
  if (probe || !byTask(permit.mode)) return {...plan,routing:'manual'};
  if (plan.goal === 'staff' || plan.role === 'research' || plan.role === 'translate') return {...plan,routing:'fixed'};
  const request = commandText(data.question);
  if (permit.mode === 'rules' || plan.role !== 'chat' || !classifyText ||
      Object.values(permit.preferences ?? {}).includes('local') ||
      /^(?:你好|您好|谢谢|嗨|早上好|什么是|为什么|什么叫|解释|介绍一下|推荐|hello\b|hi\b|hey\b|what (?:is|does)|why\b|explain\b|how (?:does|do) )|是谁写的|谁写的|作者是谁|《/i.test(request))
    return {...plan,routing:'rules'};
  const text = redact(request);
  const question = text.length <= 240 ? text : text.slice(0,180) + ' … ' + text.slice(-57);
  const role = await classifyText(question);
  if (!Object.hasOwn(defaults,role) || role==='review' || role==='reply') return {...plan,routing:'fallback'};
  // Do not let unrelated search hits override a confirmed writing, code or translation task.
  const goal = role === 'research' ? 'search' : role === 'chat' ? plan.goal : 'general';
  return {role,goal,routing:'qwen'};
}

export function validChanges(changes, models) {
  return changes === undefined || (changes && typeof changes === 'object' && !Array.isArray(changes)
    && Object.entries(changes).every(([role,id]) => Object.hasOwn(defaults,role) &&
      (id === '' || id === 'local' || (defaults[role].includes(id) && Object.hasOwn(models,id)))));
}

export function orderFor(role, models, {mode, preferences}) {
  if (mode === 'off' || mode === 'local') return [];
  const order = defaults[role].filter(id => Object.hasOwn(models,id));
  const preferred = byTask(mode) ? preferences?.[role] : mode;
  if (preferred === 'local') return [];
  if (order.includes(preferred)) order.unshift(...order.splice(order.indexOf(preferred),1));
  return order;
}

// A snapshot for the owner. Only the atomic reservation at dispatch guarantees a slot.
export function routeSummary(models, state, local, locked, now = Date.now()) {
  return Object.fromEntries(Object.entries(defaults).map(([role,ids]) => {
    const choices = ids.filter(id => Object.hasOwn(models,id));
    if (local) choices.push('local');
    const next = locked ? [] : orderFor(role,models,state).filter(id =>
      !(state.metrics[id]?.cooldown > now) && (isSilicon(id) ? state.silicon[id].ready :
        (state.usage[group(id)] || 0) < state.limits[group(id)])
    ).slice(0,2);
    if (!locked && state.mode !== 'off' && local && !['review','reply'].includes(role) && next.length < 2)
      next.push('local');
    return [role,{choices,next}];
  }));
}

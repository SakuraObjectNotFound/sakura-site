import { intent } from './sakura-tools.js';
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

const translation = /翻译|译成|翻成|中译英|英译中|英翻中|中翻英|用(?:英|中|日)文怎么说|\b(?:translate|translation|into (?:chinese|english|japanese))\b/i;
const editing = /润色|改写|校对|改成.{0,8}(语气|风格)|总结(?:以下|下面|这段)|扩写|缩写|压缩成|\b(?:rewrite|edit|paraphrase|proofread|summari[sz]e)\b/i;
const coding = /代码|编程|编译|报错|异常栈|堆栈|空指针|死锁|调试|排查|单元测试|正则|脚本|函数|慢查询|(?:写|实现|优化|修复).{0,14}(?:接口|算法|程序|组件)|\x60{3}|\b(?:code|coding|debug|debugging|traceback|stack trace|exception|regex|sql|function|script|unit tests?|refactor|implement|compile|syntaxerror|typeerror)\b|(?:写|实现|示例|示范|用|优化|\bwrite\b|\busing\b).{0,28}(?:java|python|golang|rust|typescript|c\+\+|shell|spring boot)/i;
const composing = /(?:写|拟|起草|创作|编).{0,12}(?:文章|信|诗|故事|文案|邮件|介绍|稿|段|篇|简历|标题|小说|通知|评论|回复|总结|大纲|祝福)|造句|\b(?:write|compose|draft)\b/i;
const analysis = /对比|比较|区别|权衡|优缺点|推理|推导|计算|解方程|证明|利弊|取舍|方案设计|分析.{0,12}(?:原因|方案|影响)|\b(?:compare|comparison|versus|vs|trade-?offs?|pros and cons|derive|prove|calculate|solve|analy[sz]e|difference between)\b/i;

// No model call for classification. Only the authenticated task mode can route a stored comment.
export function classify(data) {
  if (data.mode === 'review' || data.mode === 'reply') return {role:data.mode, goal:'staff'};
  const q = data.question.normalize('NFKC');
  const goal = intent(q);
  if (goal === 'site' || goal === 'live') return {role:'research',goal};
  if (translation.test(q)) return {role:'translate',goal:'general'};
  if (editing.test(q)) return {role:'write',goal:'general'};
  if (coding.test(q)) return {role:'code',goal:'general'};
  if (analysis.test(q)) return {role:'reason',goal:'general'};
  if (composing.test(q)) return {role:'write',goal:'general'};
  // Short factual questions may match a work or article even without a site keyword.
  return {role:'chat',goal};
}

export const byTask = mode => mode === 'auto' || mode === 'rules';

// The private model may suggest a task, never a provider, permission or action.
// Keep explicit translations, evidence gates and moderation on deterministic paths.
export async function planQuestion(data, permit, probe, backend) {
  const plan = classify(data);
  if (probe || !byTask(permit.mode)) return {...plan,routing:'manual'};
  if (plan.goal === 'staff' || plan.role === 'research' || plan.role === 'translate') return {...plan,routing:'fixed'};
  if (permit.mode === 'rules') return {...plan,routing:'rules'};
  try {
    const text = redact(data.question);
    const question = text.length <= 240 ? text : text.slice(0,180) + ' … ' + text.slice(-57);
    const result = await backend('/assistant/route', {lang:data.lang,question}, 3200);
    const role = result?.role;
    if (result?.available === true && ['chat','write','translate','code','reason','research'].includes(role)) {
      // Preserve the article lookup for short factual questions, even on misclassification.
      const goal = role === 'research' ? 'search' : plan.goal;
      return {role,goal,routing:'gemma'};
    }
  } catch { /* The local model can be switched off independently. */ }
  return {...plan,routing:'fallback'};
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
    if (!locked && state.mode !== 'off' && local && next.length < 2) next.push('local');
    return [role,{choices,next}];
  }));
}

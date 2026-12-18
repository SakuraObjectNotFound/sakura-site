---
title: "Agent Skill 里应该放什么"
description: "用一份月报试写技能说明，再用一个无关请求检查助手能否判断何时该用它。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

Agent Skill 是可复用的任务说明包，核心是说明什么时候用、怎样做的 SKILL.md 文件。需要时可以附上脚本和样例。

拿月报举例，给技能写清何时使用、要读哪些字段、输出哪张表，再放一份已核对的微型样例。用“汇总四月工单”检查它会被用上，再用“解释什么叫工单”检查无关请求。把样例中的数字换一遍，验证流程能处理新的输入。

[Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我会把最容易忘记的业务约定放进技能，把每个月必然变化的数据留给调用时提供。这样负责人只需要维护一处约定。

## 思考

如果报表模板更新，哪个回归样例最能发现旧技能仍在生成旧表头？

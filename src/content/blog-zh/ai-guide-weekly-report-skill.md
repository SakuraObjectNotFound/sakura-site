---
title: "把每周重复的交接说明写成一个 Agent Skill"
description: "一份反复使用的交接规则可以放进 SKILL.md。下面给出一份最小文件、练习输入和验收条件。"
pubDate: 2026-07-08
firstPublished: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["AI 教程", "工具与技能"]
featured: false
draft: false
---

资料归档于 2026-07-08，本站首次发布于 2026-12-12。

## 准备这次练习

提示词负责这一次的具体材料。技能目录可以保存跨周通用的写法和参照材料。使用支持 Agent Skills 的客户端时，按其说明载入目录。在普通聊天里也可以直接粘贴同一份规则，先验证它写得是否够清楚。

## 试着这样做

创建 weekly-handover/SKILL.md，内容如下：

```markdown
---
name: weekly-handover
description: Prepare a weekly handover from numbered project updates.
---

List completed work, next actions and open questions. Keep the source ID for each item. Write “unconfirmed” for a missing owner.
```

练习输入另行发送：“S1 测试已通过；S2 下周需补截图，负责人未定。”

## 怎样检查结果

S1 应进入已完成，S2 是下周待办，截图负责人进入待确认。再提供一份明确了负责人的输入，检查未决项随材料消失。技能文件只放长期规则；每周材料单独提供，避免下周摘要混入这周的旧数据。

## 参考资料

- [Anthropic · Agent Skills · 2025-10-16](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [同主题教程](/zh/ai/guides/#connections)

## 读后有感

一份技能的价值可以由另一位同事验收：只给他说明文件和新材料，看他能否复现同样的栏目与引用。

## 思考

哪些内容每周都在变，应当从技能文件移到当次输入？

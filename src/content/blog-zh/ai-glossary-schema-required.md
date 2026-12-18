---
title: "结构化输出里的必填字段"
description: "负责人尚未确定，字段缺失和明确填入 null 会带来不同的校验结果。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

JSON Schema 的 required 列出对象必须带哪些属性。属性的值允许写什么，另由它的类型和其他约束决定。

假设每条记录都必须带 owner，取值允许字符串或 null。原文“已经排期，待指派”适合写成 {"owner":null}。空对象缺少字段，虚构一个人名则会通过形状检查却违背原文。把三份结果留在样例集中，分别测试解析器和人工核验。

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我倾向于让“未知”有自己明确的值。这样汇总表可以数出待指派的记录，审核人也看得到空缺。

## 思考

如果后来出现“负责人尚未公开”，它应该与“待指派”共用一个值吗？

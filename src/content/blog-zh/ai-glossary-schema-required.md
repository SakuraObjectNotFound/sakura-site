---
title: "结构化输出里的必填字段"
description: "工单摘要缺少负责人时，含有必填字段的 JSON 也可能通过格式检查。字段是否存在、值能否为空和内容是否有依据要分别核对。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
---

## 用例

假设每条记录都必须带 owner，取值允许字符串或 null。原文“已经排期，待指派”适合写成 {"owner":null}。空对象缺少字段，虚构一个人名则会通过形状检查却违背原文。把三份结果留在样例集中，分别测试解析器和人工核验。

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我倾向于让“未知”有自己明确的值。这样汇总表可以数出待指派的记录，审核人也看得到空缺。

## 思考

如果后来出现“负责人尚未公开”，它应该与“待指派”共用一个值吗？

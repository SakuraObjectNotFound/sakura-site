---
title: "给一条 JSON 提取结果做两次验收"
description: "便条上只有日期和事项，JSON 里怎么多了个负责人？先验格式，再追问这人从哪儿来的。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

## 负责人待定时怎样填表

便条写着“周五更新价格表，负责人待定”。约定 action 和 owner 两个键都必填，owner 可为空。候选 A 为 {"action":"更新价格表","owner":"Lee"}，候选 B 为 {"action":"更新价格表","owner":null}。先只检查键与类型，再逐值找证据。两条都能通过第一关，第二关只有 B 有依据。把便条改成“Lee 确认负责”后重新评分。

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI 实训室](/zh/ai/lab/)

## 读后有感

我会把两列验收结果都存下。只保留最终通过数，就看不到问题究竟出在格式还是证据。

## 思考

原文只有“由销售组跟进”，而字段只接受个人名称时，该怎样处理？

---
title: "一次智能体验收，应该给哪一步打分？"
description: "Anthropic 发布了智能体评测指南，区分了测试任务、重复试跑和评分器。对于能操作工具的助手，最终留下的工作结果也可以成为评分对象。"
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-09", "source": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "publisher": "Anthropic"}
tags: ["AI 资讯", "Anthropic"]
featured: false
draft: false
---

事件日期为 2026-01-09。本站首次发布于 2026-12-12。

## 发生了什么

Anthropic 发布了智能体评测指南，区分了测试任务、重复试跑和评分器。对于能操作工具的助手，最终留下的工作结果也可以成为评分对象。 [Anthropic · 2026-01-09](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

## 用一个工作场景来看

想象一个替同事登记维修单的助手：对话说“已经登记”，测试系统却仍有零张工单。按回复措辞打分会判通过；查测试台账就会发现漏单。把同一句请求再跑几次，还能看出它是否只在某一次碰巧做对。

[查看同月 AI 资讯](/zh/ai/news/#m-2026-01)

## 读后有感

我会先写出“台账里恰好一张工单”这句验收条件。有了它，模型用几句话确认就成为次要问题。

## 思考

你手上的哪项任务，在聊天窗口之外留有可以核对的结果？

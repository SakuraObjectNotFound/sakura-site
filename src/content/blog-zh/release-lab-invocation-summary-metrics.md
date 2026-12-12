---
title: "把一次 AI 调用的汇总事件和明细事件对在一起"
description: "LangChain4j 1.23.0 加入 AiServiceInvocationSummaryEvent，可汇集一次 AI Service 调用的事件。监控同时消费明细与汇总时，同一次动作可能会记两遍。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-10-29，本站首次发布于 2026-12-12。

LangChain4j 1.23.0 加入 AiServiceInvocationSummaryEvent，可汇集一次 AI Service 调用的事件。监控同时消费明细与汇总时，同一次动作可能会记两遍。 [langchain4j/langchain4j 1.23.0 · 2026-10-28](https://github.com/langchain4j/langchain4j/releases/tag/1.23.0)

## 在项目里验证

构造两次有独立标识的调用：一次直接作答，另一次调用一个本地工具后作答。让测试监听器暂存逐条事件和调用汇总。按运行标识归组后，核对第一组工具执行数为零、第二组为一。分别用两种事件视图做计数，展示层再选定一个来源作为总数。

## 读后有感

这项检查最容易被“一共有一个工具调用”的总数蒙混过去。把两组分开，工具事件串到另一条请求上也会暴露。

## 思考

如果汇总事件延迟到达，你的页面会怎样显示那次调用？

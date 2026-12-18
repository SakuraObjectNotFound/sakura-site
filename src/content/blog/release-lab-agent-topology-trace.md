---
title: "Reading the path an agent actually took"
description: "Trace a complete order and an order without an address to verify the nodes a workflow report says were visited."
pubDate: 2026-03-06
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "用一份完整订单和一份缺少地址的订单验证执行报告，检查实际经过的节点。"
---

LangChain4j 1.12.1 added an HTML report for agent topology and execution. A diagram may contain three possible paths even when a particular request took only one. [langchain4j/langchain4j 1.12.1 · 2026-03-05](https://github.com/langchain4j/langchain4j/releases/tag/1.12.1)

## Follow an order with no address

Give a test workflow two exits. A complete order generates a receipt. An order with no address requests a correction. Run each fixture once, save the reports separately and record visited nodes, their order and the returned result. Both reports should identify the same decision point. Only the completed order should have an executed receipt step.

## Reflections

Anonymous fixtures are enough to reveal the branch. A run identifier tied to the saved report is the detail that lets a second reader check the result.

## A question to consider

Which assertions should survive the addition of a fallback branch?

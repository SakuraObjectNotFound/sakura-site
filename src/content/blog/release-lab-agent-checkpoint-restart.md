---
title: "Finding the correct restart point for an agent"
description: "After a restart, spare the agent a second trip through completed work. LangChain4j 1.13.0 made agent execution state persistable and recoverable. A restart test needs an observable side effect. Otherwise a complete rerun can look exactly like a successful resume."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "断电重启后，别让助手把做过的事再做一遍。LangChain4j 1.13.0 增加了持久化与恢复智能体执行状态的能力。恢复测试需要看得见的副作用，否则整段重跑也可能得到同一段回答。"
---

LangChain4j 1.13.0 made agent execution state persistable and recoverable. A restart test needs an observable side effect. Otherwise a complete rerun can look exactly like a successful resume. [langchain4j/langchain4j 1.13.0 · 2026-04-09](https://github.com/langchain4j/langchain4j/releases/tag/1.13.0)

## Try it in your project

Use three steps: assign a manuscript number, read the manuscript and produce a summary. Have the first step append the number to a test ledger. Save the execution after the second step, stop the process and resume in another JVM. Look for one number in the ledger and a completed summary. Match the number in that summary to the original entry.

## Reflections

Recording a business event and persisting a checkpoint are two operations. A final paragraph of plausible prose tells you little about what happened between them.

## A question to consider

Between which two operations would a restart make a duplicate easiest to see?

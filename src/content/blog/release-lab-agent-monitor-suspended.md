---
title: "Showing a suspended agent in the monitor"
description: "Waiting for approval and freezing look equally quiet on a dashboard. LangChain4j 1.24.0 added suspension support to AgentMonitor. A quiet stream of output could mean work is still running or that a person now holds the next decision."
pubDate: 2026-11-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "等人签字和卡死看起来都很安静，仪表盘怎么分辨？LangChain4j 1.24.0 的 AgentMonitor 增加了对暂停状态的支持。同样是几十秒没有新输出，可能是模型还在生成，也可能是流程正等人签字。"
---

LangChain4j 1.24.0 added suspension support to AgentMonitor. A quiet stream of output could mean work is still running or that a person now holds the next decision. [langchain4j/langchain4j 1.24.0 · 2026-11-18](https://github.com/langchain4j/langchain4j/releases/tag/1.24.0)

## Try it in your project

Give a local demo workflow one human review step. Record its last visible event before suspension, the state while it waits and its first event after resumption. Refresh the monitor during the wait. Check that the waiting task stays distinguishable from a finished one. Complete a second task directly and verify that the two rows remain in their proper states.

## Reflections

The state label directs the operator’s next call. “Awaiting review” points to a person. An endlessly turning spinner can send someone looking for a service to restart.

## A question to consider

Which timestamp should remain visible when a reviewer goes offline?

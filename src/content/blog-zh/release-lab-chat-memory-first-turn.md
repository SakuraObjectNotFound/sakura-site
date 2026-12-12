---
title: "同一个会话同时收到两条开场白"
description: "LangChain4j 1.15.1 的发布记录列出 ChatMemoryService.getOrCreateChatMemory 的并发修复。第一次创建会话时，两条消息可能同时抵达。"
pubDate: 2026-05-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-05-29，本站首次发布于 2026-12-12。

LangChain4j 1.15.1 的发布记录列出 ChatMemoryService.getOrCreateChatMemory 的并发修复。第一次创建会话时，两条消息可能同时抵达。 [langchain4j/langchain4j 1.15.1 · 2026-05-28](https://github.com/langchain4j/langchain4j/releases/tag/1.15.1)

## 在项目里验证

用空的测试存储和固定会话编号，给内存工厂加一个创建计数器。两个任务准备就绪后，从同一个起跑信号放行，一起请求该编号。在工厂记录请求的编号和返回实例，再用不同编号做对照。先验证同一编号的创建行为，消息追加次序则另设测试并写清自己对并发写入的约定。

## 读后有感

只查最终聊天记录，会把初始化和追加的两类问题揉在一起。那个小小的工厂计数器能直接告诉你创建过几份内存。

## 思考

数据库里只剩一份记录时，还能从哪里发现创建过两个内存对象？

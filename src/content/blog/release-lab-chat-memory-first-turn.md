---
title: "Two first messages for one chat memory"
description: "Two hellos knock at the same instant. How many conversations answer? LangChain4j 1.15.1 includes a concurrency fix in ChatMemoryService.getOrCreateChatMemory. The first two messages in a conversation can arrive at the same time."
pubDate: 2026-05-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "同一扇门同时响了两次「你好」，要开几个会话？LangChain4j 1.15.1 的发布记录列出 ChatMemoryService.getOrCreateChatMemory 的并发修复。第一次创建会话时，两条消息可能同时抵达。"
---

LangChain4j 1.15.1 includes a concurrency fix in ChatMemoryService.getOrCreateChatMemory. The first two messages in a conversation can arrive at the same time. [langchain4j/langchain4j 1.15.1 · 2026-05-28](https://github.com/langchain4j/langchain4j/releases/tag/1.15.1)

## Try it in your project

Use an empty test store, one conversation identifier and a counter in the memory factory. Release two waiting tasks from the same starting signal and have both request that identifier. Record the identifier and instance the factory creates. Repeat with separate identifiers as a control. Establish the creation behaviour first. Ordering concurrent message writes needs a separate test and an explicit application contract.

## Reflections

A final transcript conflates initialization with appending. The little counter in the factory answers a narrower question directly: how many memories were created?

## A question to consider

If the database ends up with one row, where else could two in-memory objects have left evidence?

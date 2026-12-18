---
title: "Two first messages for one chat memory"
description: "Start two calls on an empty session and compare memory creation counts with messages actually stored."
pubDate: 2026-05-29
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "在空会话上同时发起两次调用，分别统计内存对象创建次数和实际保存的消息。"
---

LangChain4j 1.15.1 includes a concurrency fix in ChatMemoryService.getOrCreateChatMemory. The first two messages in a conversation can arrive at the same time. [langchain4j/langchain4j 1.15.1 · 2026-05-28](https://github.com/langchain4j/langchain4j/releases/tag/1.15.1)

## Two first messages arriving together

Use an empty test store, one conversation identifier and a counter in the memory factory. Release two waiting tasks from the same starting signal and have both request that identifier. Record the identifier and instance the factory creates. Repeat with separate identifiers as a control. Establish the creation behaviour first. Ordering concurrent message writes needs a separate test and an explicit application contract.

## Reflections

A final transcript conflates initialization with appending. The little counter in the factory answers a narrower question directly: how many memories were created?

## A question to consider

If the database ends up with one row, where else could two in-memory objects have left evidence?

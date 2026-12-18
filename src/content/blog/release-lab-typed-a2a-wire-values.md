---
title: "What crossed the wire in a typed A2A call?"
description: "Replay an A2A request and compare argument types before and after transport."
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "用一份可回放的 A2A 请求对比发送前和接收后的参数类型，找出传输中被改写的值。"
---

LangChain4j 1.13.1 corrected argument type handling for typed A2A agents. A printed 17 could have been a number or a two-character string. [langchain4j/langchain4j 1.13.1 · 2026-04-23](https://github.com/langchain4j/langchain4j/releases/tag/1.13.1)

## Trace a value’s type across the wire

Capture JSON at a local test receiver before deserialization. Give it an integer quantity and a string reference. Send quantity 17 with reference “017”, then change the quantity to zero. Inspect JSON node types, the leading zero and the numeric value. Formatting both values as log strings too early destroys the evidence.

## Reflections

The leading zero is a cheap witness. Two payloads that look alike in a debugger can identify different items in an inventory system.

## A question to consider

Which identifiers in your service consist of digits but must remain text?

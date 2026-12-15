---
title: "What crossed the wire in a typed A2A call?"
description: "The argument made the journey. Did its type arrive too? LangChain4j 1.13.1 corrected argument type handling for typed A2A agents. A printed 17 could have been a number or a two-character string."
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "参数到了对面，类型这张名片还在吗？LangChain4j 1.13.1 修正了有类型的 A2A 智能体如何取得实参类型。日志中的 17 既可能是数字，也可能是两个字符。"
---

LangChain4j 1.13.1 corrected argument type handling for typed A2A agents. A printed 17 could have been a number or a two-character string. [langchain4j/langchain4j 1.13.1 · 2026-04-23](https://github.com/langchain4j/langchain4j/releases/tag/1.13.1)

## Try it in your project

Capture JSON at a local test receiver before deserialization. Give it an integer quantity and a string reference. Send quantity 17 with reference “017”, then change the quantity to zero. Inspect JSON node types, the leading zero and the numeric value. Formatting both values as log strings too early destroys the evidence.

## Reflections

The leading zero is a cheap witness. Two payloads that look alike in a debugger can identify different items in an inventory system.

## A question to consider

Which identifiers in your service consist of digits but must remain text?

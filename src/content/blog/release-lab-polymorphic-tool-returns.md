---
title: "Testing both branches of a polymorphic tool contract"
description: "Two subtypes use the same door. Do they keep their identities? LangChain4j 1.14.0 added support for polymorphic return types and tool parameters. A pair of Java subtypes creates a concrete question for the caller: how does it tell which one arrived?"
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "两个子类共用一扇门，出来时还认得自己吗？LangChain4j 1.14.0 增加对多态返回值和工具参数的支持。Java 端有两个子类，并不能单独证明调用方能把两类响应区分开。"
---

LangChain4j 1.14.0 added support for polymorphic return types and tool parameters. A pair of Java subtypes creates a concrete question for the caller: how does it tell which one arrived? [langchain4j/langchain4j 1.14.0 · 2026-04-30](https://github.com/langchain4j/langchain4j/releases/tag/1.14.0)

## Try it in your project

In your application’s serialization contract, choose distinct kind tags for delivery and collection. Give delivery a street and collection a shop identifier. Decode both fixtures with production settings and check each concrete subtype and its unique field. Then try an unknown tag and verify that the application produces a recognizable failure. Use the tags your application actually declares.

## Reflections

With nullable fields everywhere, a mistyped tag can leave a screen offering both an empty shop and an empty address. One unknown-tag fixture is enough to make the outcome visible.

## A question to consider

At what point can the caller first tell which reply it received?

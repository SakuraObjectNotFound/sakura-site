---
title: "Testing both branches of a polymorphic tool contract"
description: "Return two types from a tool and follow their type identifiers and fields through serialisation and deserialisation."
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "让同一个工具返回两种类型，沿序列化和反序列化过程核对类型标识与字段。"
---

LangChain4j 1.14.0 added support for polymorphic return types and tool parameters. A pair of Java subtypes creates a concrete question for the caller: how does it tell which one arrived? [langchain4j/langchain4j 1.14.0 · 2026-04-30](https://github.com/langchain4j/langchain4j/releases/tag/1.14.0)

## Alternate the two return types

In your application’s serialization contract, choose distinct kind tags for delivery and collection. Give delivery a street and collection a shop identifier. Decode both fixtures with production settings and check each concrete subtype and its unique field. Then try an unknown tag and verify that the application produces a recognizable failure. Use the tags your application actually declares.

## Reflections

With nullable fields everywhere, a mistyped tag can leave a screen offering both an empty shop and an empty address. One unknown-tag fixture is enough to make the outcome visible.

## A question to consider

At what point can the caller first tell which reply it received?

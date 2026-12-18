---
title: "Does a tool declared on a Java interface still appear?"
description: "Move a book lookup declaration to a Java interface and compare the names and arguments visible to the model."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "把查书工具的声明移到 Java 接口，比较迁移前后暴露给模型的名称和参数。"
---

LangChain4j 1.16.0 added discovery of @Tool methods inherited from interfaces and superclasses. Calling the implementation directly exercises Java dispatch. The model sees a generated catalogue. [langchain4j/langchain4j 1.16.0 · 2026-06-05](https://github.com/langchain4j/langchain4j/releases/tag/1.16.0)

## Compare tool names on the interface and implementation

Prepare three tiny book-lookup implementations. Put the declaration on a concrete class, a parent class and an interface respectively. Register just one implementation per run. Have a fake chat model capture its first request, then compare tool names, descriptions and parameter shapes. Expect one lookup entry in each catalogue and one invocation for the same set of arguments.

## Reflections

A catalogue snapshot beside the refactor gives the reviewer a concrete record of the contract exposed to the model.

## A question to consider

Which interface edit could compile cleanly while changing an argument description in the catalogue?

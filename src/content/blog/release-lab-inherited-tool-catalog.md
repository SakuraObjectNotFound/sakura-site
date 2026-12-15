---
title: "Does a tool declared on a Java interface still appear?"
description: "The tool moved to an interface. Did the model get the new address? LangChain4j 1.16.0 added discovery of @Tool methods inherited from interfaces and superclasses. Calling the implementation directly exercises Java dispatch. The model sees a generated catalogue."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "工具搬到了接口上，模型手里的通讯录更新了吗？LangChain4j 1.16.0 支持继承父类和接口上声明的 @Tool 方法。重构后单元测试仍能直接调用实现类，模型看到的工具清单则需要另查。"
---

LangChain4j 1.16.0 added discovery of @Tool methods inherited from interfaces and superclasses. Calling the implementation directly exercises Java dispatch. The model sees a generated catalogue. [langchain4j/langchain4j 1.16.0 · 2026-06-05](https://github.com/langchain4j/langchain4j/releases/tag/1.16.0)

## Try it in your project

Prepare three tiny book-lookup implementations. Put the declaration on a concrete class, a parent class and an interface respectively. Register just one implementation per run. Have a fake chat model capture its first request, then compare tool names, descriptions and parameter shapes. Expect one lookup entry in each catalogue and one invocation for the same set of arguments.

## Reflections

A catalogue snapshot beside the refactor gives the reviewer a concrete record of the contract exposed to the model.

## A question to consider

Which interface edit could compile cleanly while changing an argument description in the catalogue?

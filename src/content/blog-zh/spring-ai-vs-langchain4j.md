---
title: "Spring AI 还是 LangChain4j：2026 年的 Java LLM 选型"
description: "从项目现有依赖、工具调用和测试需求出发，比较 Spring AI 与 LangChain4j 的集成方式。"
pubDate: 2026-11-10
updatedDate: "2026-12-26"
tags: ["Java", "Spring AI", "LangChain4j", "Architecture"]
featured: false
draft: false
---

选型可以从现成的一条请求开始：在团队维护的 Java 服务里，让模型读一段资料、调用一个工具，再把失败原因记到日志中。把这条请求分别接入两个框架，才能看出哪套配置和调试方式更适合接手的人。

如果团队长期维护 Spring Boot，可先从 Spring AI 做一次集成；独立 Java 服务也可以拿 LangChain4j 跑同一场景。

## 对比

| 维度 | Spring AI | LangChain4j |
|---|---|---|
| Spring Boot 集成 | 用 starter 配置 `ChatClient` | 也提供 Spring Boot starter，可接入 AI Services |
| 业务入口 | 用 `ChatClient` 编排一次调用 | 以 AI Services 接口声明业务方法 |
| 检索 | 用 Advisor 组织取证和上下文 | 用检索组件为 AI Services 提供上下文 |
| 工具 | 显式注册带 `@Tool` 的方法 | 给 AI Services 配置可调用工具 |

## 在同一条工单上做比较

准备一张脱敏工单、一份退货规则和一种只读订单查询工具。固定模型版本、权限、语料和超时。用两套方案回答“这笔订单还在退货期内吗”，要求返回签收日期、规则出处和结论。记录两边各改了哪些配置，哪些代码负责检索、授权和输出校验。

**Spring AI**。在现有服务中接入 `ChatClient`，用 Advisor 组织检索。让接手的同事从一次错误答复追到当时传入的文档 ID，看看已有的日志和调用链够不够用。

**LangChain4j**。用 AI Services 定义同一个业务方法，传入相同的只读工具。若应用依赖 Spring Boot，先查目标版本的 starter 和依赖约束，再比较需要自己编写的适配代码。

## 怎样判断能否上线

- 同一工单分别模拟无权限、手册缺失、工具超时。检查是否泄露订单事实、编造退货条件或重复调用。
- 记录证据命中、答案准确性和失败类型。把调用次数、token 用量及首段延迟放在相同输入和并发条件下比较。
- 若需要多步工作流，模拟第二步失败，验证哪些步骤可安全重试，哪一步需要用户重新确认。

## 怎么选

按顺序问：

1. **应用已经在 Spring Boot 里？** 先试 Spring AI，再拿接入改动和排障时间验证团队是否真的省事。
2. **核心是聊天/RAG，还是自主 Agent？** 聊天/RAG，Spring AI 够；复杂多步 Agent，再对比 LangChain4j 的 Agent API 和自研成本。
3. **有没有必须的供应商/向量库只有一边支持？** 先查当前集成列表，别听旧文章。
4. **要维护几年？** 选团队凌晨两点能 debug 的，不选 demo 最炫的。

## 别在两者之上再抽象一层

常见错误：第一个功能还没上线，就先做“供应商无关、框架无关”的抽象。最后得到两个 API 的并集、两个的 bug，还谁都用不好。

选一个。把 LLM 调用收在自己的一个薄接口后面，等真有第二个实现再抽象。

## 我的默认

Spring Boot 服务要 RAG、流式、几个只读工具：**Spring AI**。它是离现有代码最近的一步。非 Spring Java，或者产品真的以 Agent 为核心：认真评估 LangChain4j。

记录这次选择所依据的版本、失败样例和排障时间。下一次供应商接口变化时，团队可以重跑同一张工单。

## 相关阅读

- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [用 SSE 流式返回 LLM 响应](/zh/blog/streaming-llm-responses-spring-boot-sse/)
- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)

## 读后有感

框架选型会上，我愿意把两段漂亮的演示都先收起来，给两边各出一道开卷题。同一次工具调用，在两套程序里各模拟一次超时。接手的人得查清楚，刚才到底重试了几回？谁能快点翻出凭据，我就给谁多投一票。

## 思考

换个没写过这两份代码的人来排查同一次超时，第一条线索该放在哪儿，能让他少问你一句？

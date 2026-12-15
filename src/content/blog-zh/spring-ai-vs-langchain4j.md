---
title: "Spring AI 还是 LangChain4j：2026 年的 Java LLM 选型"
description: "两个框架都能聊，选型会上该问什么？把你的 Java 项目摆上桌，逐项比较 Spring AI 和 LangChain4j。"
pubDate: 2026-11-10
updatedDate: "2026-12-12"
tags: ["Java", "Spring AI", "LangChain4j", "Architecture"]
featured: false
draft: false
---

选型可以从现成的一条请求开始：在团队维护的 Java 服务里，让模型读一段资料、调用一个工具，再把失败原因记到日志中。把这条请求分别接入两个框架，才能看出哪套配置和调试方式更适合接手的人。

如果团队长期维护 Spring Boot，可先从 Spring AI 做一次集成；独立 Java 服务也可以拿 LangChain4j 跑同一场景。

## 对比

| 维度 | Spring AI | LangChain4j |
|---|---|---|
| Spring Boot 集成 | 原生 starter、`ChatClient`、自动配置 | 能用 Spring，但不是 Spring 原生 |
| 模型供应商 | 主流供应商 + OpenAI 兼容接口 | 覆盖广 |
| RAG | VectorStore、Advisor、ETL 组件 | RAG 模块、Embedding、Retriever、Reranker |
| 工具调用 | Spring Bean 上加 `@Tool` | `@Tool` / AI Services |
| Agent | 在补，但不是核心抽象 | AI Services 和 Agent 相关 API 更成熟 |
| 可观测性 | 贴合 Spring 的 Actuator/观测体系 | 能接，但要自己多接一些 |
| 学习成本 | 会 Spring 就很低 | 概念更多 |
| 适合 | 存量 Spring 服务 | 非 Spring Java、复杂 Agent |

## Spring AI 赢在哪

**像 Spring。** starter、Bean、`ChatClient`、`application.yml`。对已经在 Spring Boot 里的团队，这能省掉大量胶水代码。

**Advisor 是个好接缝。** RAG、会话记忆、护栏可以围绕一次对话组合，不用在每个 Controller 里手拼 prompt。

**生态熟。** 配置、Profile、Actuator、依赖注入、测试，都是团队已有的工具。出故障时，这比功能清单重要。

**Spring Bean 直接当工具。** 在现有服务的方法上加注解，比另建一套工具注册表轻。

## LangChain4j 赢在哪

**AI Services。** 声明一个接口，让框架把对话/工具调用接起来，写 Agent 风格的应用更顺。

**集成更广。** 需要某个 Spring AI 还没支持的模型、向量库或 Retriever，LangChain4j 可能已经有了。

**不绑 Spring。** 纯 Java、Quarkus 或一个库，用 LangChain4j 更自然，不用为了一个 LLM 客户端拖进整个 Spring 上下文。

**Agent 原语更多。** 产品真的是多步 Agent，能省时间；只是做个聊天接口，反而增加复杂度。

## 两边都弱的地方

- **评估**：都没有开箱即用的生产级评估。数据集、检索指标、答案质量还得自己搭。
- **护栏**：提示词注入、PII、输出校验是应用的事，别指望框架。
- **成本与延迟**：抽象让加 token 更容易，不会让账单更小。
- **破坏性变更**：两个项目都跑得快。锁版本、读 release notes、留集成测试。
- **可观测性**：prompt、工具调用、token 用量、延迟，还是要自己埋点。

## 怎么选

按顺序问：

1. **应用已经在 Spring Boot 里？** 是，就 Spring AI；集成成本最低，团队也熟。
2. **核心是聊天/RAG，还是自主 Agent？** 聊天/RAG，Spring AI 够；复杂多步 Agent，再对比 LangChain4j 的 Agent API 和自研成本。
3. **有没有必须的供应商/向量库只有一边支持？** 先查当前集成列表，别听旧文章。
4. **要维护几年？** 选团队凌晨两点能 debug 的，不选 demo 最炫的。

## 别在两者之上再抽象一层

常见错误：第一个功能还没上线，就先做“供应商无关、框架无关”的抽象。最后得到两个 API 的并集、两个的 bug，还谁都用不好。

选一个。把 LLM 调用收在自己的一个薄接口后面，等真有第二个实现再抽象。

## 我的默认

Spring Boot 服务要 RAG、流式、几个只读工具：**Spring AI**。它是离现有代码最近的一步。非 Spring Java，或者产品真的以 Agent 为核心：认真评估 LangChain4j。

框架不是护城河。护城河是你对业务的理解、检索质量、护栏。选那个能让你把时间花在这些事上的栈。

## 相关阅读

- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [用 SSE 流式返回 LLM 响应](/zh/blog/streaming-llm-responses-spring-boot-sse/)
- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)

## 读后有感

一段演示代码很难替团队做决定。我会请接手值班的同事分别在两个版本里追一条超时请求。能否找到请求编号、重试次数和工具耗时，直接影响一次故障要查多久。

## 思考

如果只能给两个实现各做一次演练，哪种故障最能考验你们已有的日志和监控？

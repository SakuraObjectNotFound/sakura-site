---
title: "Java 开发者转 AI 工程：从辅助编程到第一个应用"
description: "从现有的 Spring Boot 接口出发，逐步加入模型调用、文档检索和带参数校验的工具。"
pubDate: 2026-12-10
updatedDate: "2026-12-26"
tags: ["Java", "AI Engineering", "Spring AI", "Learning"]
featured: false
draft: false
---

从手头一个熟悉的 Java 接口开始。先让编程助手给它补一条校验测试，自己审完改动；再把模型接进应用，让同一批输入能反复跑、出错能查。原有的接口、数据库和排障经验，在这两步里都用得上。

## 第一阶段：用 AI 辅助 Java 开发

从一个小任务开始，例如为现有订单接口增加参数校验。把需求、相关文件、约束和完成标准交给编程助手：要求它先解释现有实现，再提出修改，最后给出验证命令和风险。检查 diff，自己运行项目的构建和相关测试；对外部代码、生成的 SQL 和依赖版本逐项核对。

不要把密钥、生产数据库内容或未经允许的用户数据粘进提示词。让助手使用脱敏样例，涉及生产写入时保留人工审批。

## 第二阶段：做一个 Spring Boot 问答接口

选一个模型服务商，将 API 密钥放在环境变量或密钥管理服务中。用 Spring AI 的 `ChatClient` 接收问题并返回结果。先记录请求耗时、失败类型和模型版本，再为超时、重试和调用费用设置边界。不同 Spring AI 版本的 starter 与配置可能不同，参考对应版本的[官方文档](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html)。

练习任务：做一个“解释 Java 异常”的接口。准备十条脱敏异常日志和预期要点，比较模型回答是否包含正确原因、排查步骤和不确定性。模型输出需要服务端校验；它可能给出看似合理的错误结论。

例如，先给出一段只有 `NullPointerException` 和一行调用栈的日志。合格的回答应指出出错位置，说明还缺哪些变量值，避免断言某个对象一定为空。再补上对应源码和脱敏输入，检查回答能否据此缩小范围。把两次输入和评分标准一起保存。

## 第三阶段：加入自己的资料

RAG 将资料分段、生成向量并建立索引；提问时检索相关片段，再连同问题交给模型。给每个片段保留来源和权限，展示引用，并准备检索不到答案的处理方式。先衡量检索是否找到了正确文档，再评估最终回答。

动手路线：[Spring AI 和 pgvector 入门](/zh/blog/spring-ai-rag-existing-spring-boot/)，然后阅读 [RAG 检索与回答评估](/zh/blog/evaluate-rag-retrieval-and-answers/)。

## 第四阶段：让模型使用工具

工具调用让模型提出结构化请求，由应用执行受控的 Java 方法。例如先开放只读的订单状态查询，再在服务端校验当前用户是否有权查看订单。写操作需要确认、幂等和审计。参考[站内 Tool Calling 教程](/zh/blog/spring-ai-tool-calling-java/)。

MCP 是应用连接外部工具和资料的协议；Skill 是给智能体使用的任务说明与可选资源。它们各自解决连接和流程复用的问题，学习时先画出权限边界，再试着连接一个本地的只读工具。

## 四周练习计划

1. 第一周：使用 AI 完成一个现有 Java 项目中的小改动，留下提示词、diff 和验证记录。
2. 第二周：实现模型问答接口，记录耗时、异常与费用，并整理十条评估样例。
3. 第三周：给问答接口加入少量文档检索，检查来源和无答案场景。
4. 第四周：增加一个只读工具，检查鉴权、错误处理和审计日志。

每周产出可运行的项目、README、失败案例和下一步改进。面试或作品展示时，解释为何选择该方案、结果怎样评估以及哪些问题仍未解决。

## 参考资料

- [Spring AI 1.0 ChatClient](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html)
- [MCP 架构](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/docs/learn/architecture.mdx)
- [Agent Skills 规范](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)

## 读后有感

我会把第一周写下的十个问题一直留到第四周。等程序接上知识库和工具，再把十个问题原样问一遍。以前答错的那一道终于答对了，先去看证据来自哪里。若是换了提示词碰巧猜中，换个问法就能看出来。

## 思考

从这十题里挑一道资料不足的题。怎样才算答对？你希望程序追问、说明缺失的资料，还是把问题交给同事？

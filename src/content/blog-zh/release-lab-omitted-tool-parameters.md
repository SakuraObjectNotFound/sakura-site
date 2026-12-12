---
title: "工具调用省略一项参数时，谁来填默认值"
description: "LangChain4j 1.15.0 支持给 @Tool 参数设置默认值。做分页查询时，省略 limit、显式给出 0 和给出 3 是三份不同的请求。"
pubDate: 2026-05-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "guide", "topic": "connections"}
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-05-16，本站首次发布于 2026-12-12。

LangChain4j 1.15.0 支持给 @Tool 参数设置默认值。做分页查询时，省略 limit、显式给出 0 和给出 3 是三份不同的请求。 [langchain4j/langchain4j 1.15.0 · 2026-05-15](https://github.com/langchain4j/langchain4j/releases/tag/1.15.0)

## 在项目里验证

选一个只读的目录查询方法，把默认条数设为 10。让测试入口将三份参数送入实际的工具执行路径，在方法入口记录拿到的数。第一份应验证默认 10，第三份验证 3。零的处理另行写成业务约定，例如明确返回空页或给出参数错误。还有一种情况是 JSON null，把它单列，记录测试版本的行为。

## 读后有感

把请求先绑到带初始值的前端对象上，很容易在调用工具前就填成 10。保留到达工具层之前的参数快照，才能找到真正补值的位置。

## 思考

哪些参数允许调用方刻意传入零？

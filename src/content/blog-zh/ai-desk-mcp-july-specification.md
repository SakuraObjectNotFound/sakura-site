---
title: "MCP 七月规范发布，无状态核心怎样影响工具调用"
description: "MCP 项目发布 2026-07-28 正式规范，包含无状态协议核心、可缓存的列表结果和更新后的 SDK。应用自己保存的业务状态仍需要有明确的归属。"
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://blog.modelcontextprotocol.io/posts/2026-07-28/", "publisher": "Model Context Protocol"}
tags: ["AI 资讯", "Model Context Protocol"]
featured: false
draft: false
---

事件日期为 2026-07-28。本站首次发布于 2026-12-12。

## 发生了什么

MCP 项目发布 2026-07-28 正式规范，包含无状态协议核心、可缓存的列表结果和更新后的 SDK。应用自己保存的业务状态仍需要有明确的归属。 [Model Context Protocol · 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

## 用一个工作场景来看

假设一个只读工具查找工单。向它请求 A-17 时，把工单号作为这次调用的输入，再用新连接重复查询。两次应定位到同一张工单。工具若需要使用者身份，还要通过服务端核准的身份上下文取数，这项检查与连接是否复用是两件事。

[查看同月 AI 资讯](/zh/ai/news/#m-2026-07)

## 读后有感

排查时我会在纸上画出三样东西：连接、请求和工单。它们的生命周期各不相同，写日志时也需要不同的编号。

## 思考

如果工具重连，你期望保留的是哪一层状态？

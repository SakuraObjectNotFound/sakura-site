---
title: "两个测试目录，检查 MCP 客户端选中了哪一个"
description: "LangChain4j 1.20.1 允许带 @McpClientSupplier 的方法接收供应器参数。应用按租户选择工具目录时，可以直接验证选择发生在哪次调用上。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-09-26，本站首次发布于 2026-12-12。

LangChain4j 1.20.1 允许带 @McpClientSupplier 的方法接收供应器参数。应用按租户选择工具目录时，可以直接验证选择发生在哪次调用上。 [langchain4j/langchain4j 1.20.1 · 2026-09-25](https://github.com/langchain4j/langchain4j/releases/tag/1.20.1)

## 在项目里验证

建立两个内存测试客户端，各自只公布一个名字不同的只读工具。依次以 A、B、A 三个上下文请求列表，记录供应器收到的参数和返回工具名。预期顺序要回到 A。再用一个空上下文试验应用约定的行为，把它写进测试。整套练习只需要本地假的工具目录。

## 读后有感

两个客户端恰好公布同名工具时，选错客户端也可能通过快照比较。给测试夹具不同的标记，三次调用才有辨识度。

## 思考

还有哪些客户端配置必须随调用上下文一起切换？

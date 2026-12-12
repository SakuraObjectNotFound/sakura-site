---
title: "langchain-mcp-adapters 0.3.1 · server_info.load_mcp_server_info 的新定义"
description: "逐项比对 langchain-mcp-adapters 0.3.0 与 0.3.1 的 Python 源文件，本次记录定位到 server_info.load_mcp_server_info。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files", "publisher": "langchain-mcp-adapters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.3.0 到 0.3.1 的变化

在扫描到的源码中，`langchain_mcp_adapters.server_info.load_mcp_server_info` 的定义出现于 0.3.1，另一份 wheel 中同一路径没有对应定义。

显式形参：`session`, `connection`, `callbacks`, `server_name`

其中没有默认值的形参为 `session`。

## 对照发行文件

对照对象是 `langchain_mcp_adapters-0.3.0-py3-none-any.whl` 与 `langchain_mcp_adapters-0.3.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.0-py3-none-any.whl" "langchain_mcp_adapters.server_info.load_mcp_server_info"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.1-py3-none-any.whl" "langchain_mcp_adapters.server_info.load_mcp_server_info"
```

[PyPI · 0.3.0 · 2026-06-10](https://pypi.org/project/langchain-mcp-adapters/0.3.0/#files) · [PyPI · 0.3.1 · 2026-07-27](https://pypi.org/project/langchain-mcp-adapters/0.3.1/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `load_mcp_server_info`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

在 0.3.1 的源码里，`langchain_mcp_adapters.server_info.load_mcp_server_info` 是异步定义。0.3.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.3.0 和 0.3.1，你会在哪一步检查 `load_mcp_server_info` 是否可用？

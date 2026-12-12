---
title: "openai-agents 0.7.0 · MCPServerManager.reconnect 的新定义"
description: "逐项比对 openai-agents 0.6.9 与 0.7.0 的 Python 源文件，本次记录定位到 MCPServerManager.reconnect。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-01-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-23", "source": "https://pypi.org/project/openai-agents/0.7.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.6.9 到 0.7.0 的变化

在扫描到的源码中，`agents.mcp.manager.MCPServerManager.reconnect` 的定义出现于 0.7.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`failed_only`

## 对照发行文件

对照对象是 `openai_agents-0.6.9-py3-none-any.whl` 与 `openai_agents-0.7.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai_agents-0.6.9-py3-none-any.whl" "agents.mcp.manager.MCPServerManager.reconnect"
python inspect_ai_wheel.py "openai_agents-0.7.0-py3-none-any.whl" "agents.mcp.manager.MCPServerManager.reconnect"
```

[PyPI · 0.6.9 · 2026-01-20](https://pypi.org/project/openai-agents/0.6.9/#files) · [PyPI · 0.7.0 · 2026-01-23](https://pypi.org/project/openai-agents/0.7.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `reconnect`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

在 0.7.0 的源码里，`agents.mcp.manager.MCPServerManager.reconnect` 是异步定义。0.6.9 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 0.6.9 和 0.7.0，你会在哪一步检查 `reconnect` 是否可用？

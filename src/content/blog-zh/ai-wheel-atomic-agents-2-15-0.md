---
title: "atomic-agents 2.15.0 · llm_attempt_spans.register_client 的新定义"
description: "逐项比对 atomic-agents 2.14.0 与 2.15.0 的 Python 源文件，本次记录定位到 llm_attempt_spans.register_client。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/atomic-agents/2.15.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.14.0 到 2.15.0 的变化

在扫描到的源码中，`atomic_agents.observability.llm_attempt_spans.register_client` 的定义出现于 2.15.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`client`

其中没有默认值的形参为 `client`。

## 对照发行文件

对照对象是 `atomic_agents-2.14.0-py3-none-any.whl` 与 `atomic_agents-2.15.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "atomic_agents-2.14.0-py3-none-any.whl" "atomic_agents.observability.llm_attempt_spans.register_client"
python inspect_ai_wheel.py "atomic_agents-2.15.0-py3-none-any.whl" "atomic_agents.observability.llm_attempt_spans.register_client"
```

[PyPI · 2.14.0 · 2026-10-20](https://pypi.org/project/atomic-agents/2.14.0/#files) · [PyPI · 2.15.0 · 2026-10-21](https://pypi.org/project/atomic-agents/2.15.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `register_client`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

在 2.15.0 的源码里，`atomic_agents.observability.llm_attempt_spans.register_client` 是同步定义。2.14.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.14.0 和 2.15.0，你会在哪一步检查 `register_client` 是否可用？

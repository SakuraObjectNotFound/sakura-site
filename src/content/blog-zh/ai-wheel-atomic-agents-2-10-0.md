---
title: "atomic-agents 2.10.0 · VideoURL.to_openai 的新定义"
description: "逐项比对 atomic-agents 2.9.1 与 2.10.0 的 Python 源文件，本次记录定位到 VideoURL.to_openai。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-08-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-11", "source": "https://pypi.org/project/atomic-agents/2.10.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.9.1 到 2.10.0 的变化

在扫描到的源码中，`atomic_agents.base.multimodal.VideoURL.to_openai` 的定义出现于 2.10.0，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `atomic_agents-2.9.1-py3-none-any.whl` 与 `atomic_agents-2.10.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "atomic_agents-2.9.1-py3-none-any.whl" "atomic_agents.base.multimodal.VideoURL.to_openai"
python inspect_ai_wheel.py "atomic_agents-2.10.0-py3-none-any.whl" "atomic_agents.base.multimodal.VideoURL.to_openai"
```

[PyPI · 2.9.1 · 2026-07-13](https://pypi.org/project/atomic-agents/2.9.1/#files) · [PyPI · 2.10.0 · 2026-08-11](https://pypi.org/project/atomic-agents/2.10.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `to_openai`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

在 2.10.0 的源码里，`atomic_agents.base.multimodal.VideoURL.to_openai` 是同步定义。2.9.1 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.9.1 和 2.10.0，你会在哪一步检查 `to_openai` 是否可用？

---
title: "atomic-agents 2.8.0 · BaseSystemPromptGenerator.generate_prompt 的新定义"
description: "逐项比对 atomic-agents 2.7.5 与 2.8.0 的 Python 源文件，本次记录定位到 BaseSystemPromptGenerator.generate_prompt。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/atomic-agents/2.8.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.7.5 到 2.8.0 的变化

在扫描到的源码中，`atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt` 的定义出现于 2.8.0，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `atomic_agents-2.7.5-py3-none-any.whl` 与 `atomic_agents-2.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "atomic_agents-2.7.5-py3-none-any.whl" "atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt"
python inspect_ai_wheel.py "atomic_agents-2.8.0-py3-none-any.whl" "atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt"
```

[PyPI · 2.7.5 · 2026-03-31](https://pypi.org/project/atomic-agents/2.7.5/#files) · [PyPI · 2.8.0 · 2026-05-29](https://pypi.org/project/atomic-agents/2.8.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `generate_prompt`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

在 2.8.0 的源码里，`atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt` 是同步定义。2.7.5 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.7.5 和 2.8.0，你会在哪一步检查 `generate_prompt` 是否可用？

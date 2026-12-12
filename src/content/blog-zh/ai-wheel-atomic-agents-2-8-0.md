---
title: "atomic-agents 2.8.0 · BaseSystemPromptGenerator.generate_prompt 的新定义"
description: "逐项比对 atomic-agents 2.7.5 与 2.8.0 的 Python 源文件，本次记录定位到 BaseSystemPromptGenerator.generate_prompt。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/atomic-agents/2.8.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt` 的定义出现于 2.8.0，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 如何复核

对照对象是 `atomic_agents-2.7.5-py3-none-any.whl` 与 `atomic_agents-2.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "atomic_agents-2.7.5-py3-none-any.whl" "atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt"
python inspect_ai_wheel.py "atomic_agents-2.8.0-py3-none-any.whl" "atomic_agents.context.system_prompt_generator.BaseSystemPromptGenerator.generate_prompt"
```

[PyPI · 2.7.5 · 2026-03-31](https://pypi.org/project/atomic-agents/2.7.5/#files) · [PyPI · 2.8.0 · 2026-05-29](https://pypi.org/project/atomic-agents/2.8.0/#files)

## 留给应用的一项回归练习

用一句分三段返回的短答，分别记录第一个片段、结束信号和拼接后的全文。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会先查应用里谁引用了 `generate_prompt`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

如果最后一段抵达而结束标志缺失，消费方怎样知道是否已经完成？

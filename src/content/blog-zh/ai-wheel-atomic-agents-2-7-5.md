---
title: "atomic-agents 2.7.5 · AtomicAgent.add_tool_result 的新定义"
description: "逐项比对 atomic-agents 2.7.4 与 2.7.5 的 Python 源文件，本次记录定位到 AtomicAgent.add_tool_result。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/atomic-agents/2.7.5/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`atomic_agents.agents.atomic_agent.AtomicAgent.add_tool_result` 的定义出现于 2.7.5，另一份 wheel 中同一路径没有对应定义。

显式形参：`content`

其中没有默认值的形参为 `content`.

## 如何复核

对照对象是 `atomic_agents-2.7.4-py3-none-any.whl` 与 `atomic_agents-2.7.5-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "atomic_agents-2.7.4-py3-none-any.whl" "atomic_agents.agents.atomic_agent.AtomicAgent.add_tool_result"
python inspect_ai_wheel.py "atomic_agents-2.7.5-py3-none-any.whl" "atomic_agents.agents.atomic_agent.AtomicAgent.add_tool_result"
```

[PyPI · 2.7.4 · 2026-03-23](https://pypi.org/project/atomic-agents/2.7.4/#files) · [PyPI · 2.7.5 · 2026-03-31](https://pypi.org/project/atomic-agents/2.7.5/#files)

## 留给应用的一项回归练习

准备一个本地演示任务，分别保留输入、一次中间交付和完成状态；重新运行时比较三个检查点。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会先查应用里谁引用了 `add_tool_result`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

如果任务只完成前半段，哪个检查点足以确定可从哪里恢复？

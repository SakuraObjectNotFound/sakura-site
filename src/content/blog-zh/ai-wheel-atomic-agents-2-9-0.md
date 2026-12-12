---
title: "atomic-agents 2.9.0 · BaseChatHistory.load 的新定义"
description: "逐项比对 atomic-agents 2.8.1 与 2.9.0 的 Python 源文件，本次记录定位到 BaseChatHistory.load。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-07-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-09", "source": "https://pypi.org/project/atomic-agents/2.9.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在扫描到的源码中，`atomic_agents.context.base_chat_history.BaseChatHistory.load` 的定义出现于 2.9.0，另一份 wheel 中同一路径没有对应定义。

显式形参：`serialized_data`

其中没有默认值的形参为 `serialized_data`.

## 如何复核

对照对象是 `atomic_agents-2.8.1-py3-none-any.whl` 与 `atomic_agents-2.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "atomic_agents-2.8.1-py3-none-any.whl" "atomic_agents.context.base_chat_history.BaseChatHistory.load"
python inspect_ai_wheel.py "atomic_agents-2.9.0-py3-none-any.whl" "atomic_agents.context.base_chat_history.BaseChatHistory.load"
```

[PyPI · 2.8.1 · 2026-06-09](https://pypi.org/project/atomic-agents/2.8.1/#files) · [PyPI · 2.9.0 · 2026-07-09](https://pypi.org/project/atomic-agents/2.9.0/#files)

## 留给应用的一项回归练习

给同一会话写入两条不同的演示记录，再打开一个新会话，逐条检查各自能读回的内容。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会先查应用里谁引用了 `load`，再追到实际的导入路径。源码位置的变化有时由旧入口继续转发，单看文件清单还不足以决定怎样改调用。

## 思考

关闭后重新打开时，哪一项应保留，哪一项只属于当前请求？

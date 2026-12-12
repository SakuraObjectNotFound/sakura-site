---
title: "llama-index-workflows 2.15.0 · state_store.deserialize_state_from_dict 增加显式参数 state_type"
description: "对照 llama-index-workflows 的 2.14.2 和 2.15.0 两份 Python 发行文件，state_store.deserialize_state_from_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-28", "source": "https://pypi.org/project/llama-index-workflows/2.15.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `workflows.context.state_store.deserialize_state_from_dict` 的定义位置，可以看到这些差异。

- 新增形参 · `state_type`

## 如何复核

对照对象是 `llama_index_workflows-2.14.2-py3-none-any.whl` 与 `llama_index_workflows-2.15.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.14.2-py3-none-any.whl" "workflows.context.state_store.deserialize_state_from_dict"
python inspect_ai_wheel.py "llama_index_workflows-2.15.0-py3-none-any.whl" "workflows.context.state_store.deserialize_state_from_dict"
```

[PyPI · 2.14.2 · 2026-02-13](https://pypi.org/project/llama-index-workflows/2.14.2/#files) · [PyPI · 2.15.0 · 2026-02-28](https://pypi.org/project/llama-index-workflows/2.15.0/#files)

## 留给应用的一项回归练习

给同一会话写入两条不同的演示记录，再打开一个新会话，逐条检查各自能读回的内容。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

我会在记录里单列 `state_type` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

关闭后重新打开时，哪一项应保留，哪一项只属于当前请求？

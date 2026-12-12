---
title: "semantic-kernel 1.41.1 · chat_history_reducer_utils.locate_safe_reduction_index 增加显式参数 has_system_message"
description: "对照 semantic-kernel 的 1.41.0 和 1.41.1 两份 Python 发行文件，chat_history_reducer_utils.locate_safe_reduction_index 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/semantic-kernel/1.41.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
---

## 发行包里改了什么

在 `semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index` 的定义位置，可以看到这些差异。

- 新增形参 · `has_system_message`

## 如何复核

对照对象是 `semantic_kernel-1.41.0-py3-none-any.whl` 与 `semantic_kernel-1.41.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.0-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
python inspect_ai_wheel.py "semantic_kernel-1.41.1-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
```

[PyPI · 1.41.0 · 2026-03-13](https://pypi.org/project/semantic-kernel/1.41.0/#files) · [PyPI · 1.41.1 · 2026-03-25](https://pypi.org/project/semantic-kernel/1.41.1/#files)

## 留给应用的一项回归练习

给同一会话写入两条不同的演示记录，再打开一个新会话，逐条检查各自能读回的内容。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会在记录里单列 `has_system_message` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

关闭后重新打开时，哪一项应保留，哪一项只属于当前请求？

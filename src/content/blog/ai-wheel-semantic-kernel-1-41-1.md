---
title: "semantic-kernel 1.41.1 · chat_history_reducer_utils.locate_safe_reduction_index in the release files"
description: "Comparing the 1.41.0 and 1.41.1 Python distributions reveals a change to chat_history_reducer_utils.locate_safe_reduction_index. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/semantic-kernel/1.41.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 的 1.41.0 和 1.41.1 两份 Python 发行文件，chat_history_reducer_utils.locate_safe_reduction_index 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.41.0 with 1.41.1

Compare the signature of `semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index` in 1.41.0 and 1.41.1. Start with the arguments your application passes by name.

- New named parameters · `has_system_message`

## Inspect both wheels

The comparison uses `semantic_kernel-1.41.0-py3-none-any.whl` and `semantic_kernel-1.41.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.0-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
python inspect_ai_wheel.py "semantic_kernel-1.41.1-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
```

[PyPI · 1.41.0 · 2026-03-13](https://pypi.org/project/semantic-kernel/1.41.0/#files) · [PyPI · 1.41.1 · 2026-03-25](https://pypi.org/project/semantic-kernel/1.41.1/#files)

## A regression check for your project

Take a working 1.41.0 call to `locate_safe_reduction_index` and repeat it on 1.41.1 with the same arguments. Then pass `has_system_message` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.41.1.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `has_system_message` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `locate_safe_reduction_index` use when you omit `has_system_message` in 1.41.1? Which observable result would you compare with 1.41.0?

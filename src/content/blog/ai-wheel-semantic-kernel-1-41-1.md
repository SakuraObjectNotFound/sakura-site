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
---

## What changed in the distributions

The definition of `semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index` shows the following differences.

- New named parameters · `has_system_message`

## How to check the evidence

The comparison uses `semantic_kernel-1.41.0-py3-none-any.whl` and `semantic_kernel-1.41.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.41.0-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
python inspect_ai_wheel.py "semantic_kernel-1.41.1-py3-none-any.whl" "semantic_kernel.contents.history_reducer.chat_history_reducer_utils.locate_safe_reduction_index"
```

[PyPI · 1.41.0 · 2026-03-13](https://pypi.org/project/semantic-kernel/1.41.0/#files) · [PyPI · 1.41.1 · 2026-03-25](https://pypi.org/project/semantic-kernel/1.41.1/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `has_system_message` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

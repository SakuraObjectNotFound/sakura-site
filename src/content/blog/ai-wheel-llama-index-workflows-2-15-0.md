---
title: "llama-index-workflows 2.15.0 · state_store.deserialize_state_from_dict adds the named parameter state_type"
description: "Comparing the 2.14.2 and 2.15.0 Python distributions reveals a change to state_store.deserialize_state_from_dict. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-28", "source": "https://pypi.org/project/llama-index-workflows/2.15.0/#files", "publisher": "llama-index-workflows · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-index-workflows 的 2.14.2 和 2.15.0 两份 Python 发行文件，state_store.deserialize_state_from_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `workflows.context.state_store.deserialize_state_from_dict` shows the following differences.

- New named parameters · `state_type`

## How to check the evidence

The comparison uses `llama_index_workflows-2.14.2-py3-none-any.whl` and `llama_index_workflows-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_index_workflows-2.14.2-py3-none-any.whl" "workflows.context.state_store.deserialize_state_from_dict"
python inspect_ai_wheel.py "llama_index_workflows-2.15.0-py3-none-any.whl" "workflows.context.state_store.deserialize_state_from_dict"
```

[PyPI · 2.14.2 · 2026-02-13](https://pypi.org/project/llama-index-workflows/2.14.2/#files) · [PyPI · 2.15.0 · 2026-02-28](https://pypi.org/project/llama-index-workflows/2.15.0/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `state_type` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

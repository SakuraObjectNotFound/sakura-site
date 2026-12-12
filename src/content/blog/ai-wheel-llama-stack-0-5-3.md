---
title: "llama-stack 0.5.3 · InferenceRouter.list_chat_completions adds the named parameter request"
description: "Comparing the 0.4.6 and 0.5.3 Python distributions reveals a change to InferenceRouter.list_chat_completions. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://pypi.org/project/llama-stack/0.5.3/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.4.6 和 0.5.3 两份 Python 发行文件，InferenceRouter.list_chat_completions 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `llama_stack.core.routers.inference.InferenceRouter.list_chat_completions` shows the following differences.

- New named parameters · `request`
- Names found only in the earlier definition · `after`, `limit`, `model`, `order`
- New names without a default · `request`

## How to check the evidence

The comparison uses `llama_stack-0.4.6-py3-none-any.whl` and `llama_stack-0.5.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_stack-0.4.6-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
python inspect_ai_wheel.py "llama_stack-0.5.3-py3-none-any.whl" "llama_stack.core.routers.inference.InferenceRouter.list_chat_completions"
```

[PyPI · 0.4.6 · 2026-05-29](https://pypi.org/project/llama-stack/0.4.6/#files) · [PyPI · 0.5.3 · 2026-06-26](https://pypi.org/project/llama-stack/0.5.3/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

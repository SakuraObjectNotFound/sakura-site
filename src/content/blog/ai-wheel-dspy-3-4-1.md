---
title: "dspy 3.4.1 · TwoStepAdapter.format_user_message_content adds the named parameter main_request"
description: "Comparing the 3.4.0 and 3.4.1 Python distributions reveals a change to TwoStepAdapter.format_user_message_content. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/dspy/3.4.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.4.0 和 3.4.1 两份 Python 发行文件，TwoStepAdapter.format_user_message_content 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.4.0 with 3.4.1

Compare the signature of `dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content` in 3.4.0 and 3.4.1. Start with the arguments your application passes by name.

- New named parameters · `main_request`

## Inspect both wheels

The comparison uses `dspy-3.4.0-py3-none-any.whl` and `dspy-3.4.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.4.0-py3-none-any.whl" "dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content"
python inspect_ai_wheel.py "dspy-3.4.1-py3-none-any.whl" "dspy.adapters.two_step_adapter.TwoStepAdapter.format_user_message_content"
```

[PyPI · 3.4.0 · 2026-09-25](https://pypi.org/project/dspy/3.4.0/#files) · [PyPI · 3.4.1 · 2026-10-12](https://pypi.org/project/dspy/3.4.1/#files)

## A regression check for your project

Take a working 3.4.0 call to `format_user_message_content` and repeat it on 3.4.1 with the same arguments. Then pass `main_request` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.4.1.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `main_request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `format_user_message_content` use when you omit `main_request` in 3.4.1? Which observable result would you compare with 3.4.0?

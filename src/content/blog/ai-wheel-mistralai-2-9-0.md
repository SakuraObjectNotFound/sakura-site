---
title: "mistralai 2.9.0 · BetaPrompts.list adds the named parameter sort_field"
description: "Comparing the 2.8.0 and 2.9.0 Python distributions reveals a change to BetaPrompts.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/mistralai/2.9.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 2.8.0 和 2.9.0 两份 Python 发行文件，BetaPrompts.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.8.0 with 2.9.0

Compare the signature of `mistralai.client.beta_prompts.BetaPrompts.list` in 2.8.0 and 2.9.0. Start with the arguments your application passes by name.

- New named parameters · `sort_field`, `sort_direction_query_parameter`, `sort_by`, `sort_direction_query_parameter1`

## Inspect both wheels

The comparison uses `mistralai-2.8.0-py3-none-any.whl` and `mistralai-2.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mistralai-2.8.0-py3-none-any.whl" "mistralai.client.beta_prompts.BetaPrompts.list"
python inspect_ai_wheel.py "mistralai-2.9.0-py3-none-any.whl" "mistralai.client.beta_prompts.BetaPrompts.list"
```

[PyPI · 2.8.0 · 2026-07-28](https://pypi.org/project/mistralai/2.8.0/#files) · [PyPI · 2.9.0 · 2026-08-04](https://pypi.org/project/mistralai/2.9.0/#files)

## A regression check for your project

Take a working 2.8.0 call to `list` and repeat it on 2.9.0 with the same arguments. Then pass `sort_field` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.9.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `sort_field` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `list` use when you omit `sort_field` in 2.9.0? Which observable result would you compare with 2.8.0?

---
title: "together 2.5.0 · fine_tuning.create_finetune_request adds the named parameter random_seed"
description: "Comparing the 2.4.0 and 2.5.0 Python distributions reveals a change to fine_tuning.create_finetune_request. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/together/2.5.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.4.0 和 2.5.0 两份 Python 发行文件，fine_tuning.create_finetune_request 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.4.0 with 2.5.0

Compare the signature of `together.lib.resources.fine_tuning.create_finetune_request` in 2.4.0 and 2.5.0. Start with the arguments your application passes by name.

- New named parameters · `random_seed`

## Inspect both wheels

The comparison uses `together-2.4.0-py3-none-any.whl` and `together-2.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-2.4.0-py3-none-any.whl" "together.lib.resources.fine_tuning.create_finetune_request"
python inspect_ai_wheel.py "together-2.5.0-py3-none-any.whl" "together.lib.resources.fine_tuning.create_finetune_request"
```

[PyPI · 2.4.0 · 2026-03-11](https://pypi.org/project/together/2.4.0/#files) · [PyPI · 2.5.0 · 2026-03-18](https://pypi.org/project/together/2.5.0/#files)

## A regression check for your project

Take a working 2.4.0 call to `create_finetune_request` and repeat it on 2.5.0 with the same arguments. Then pass `random_seed` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.5.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `random_seed` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_finetune_request` use when you omit `random_seed` in 2.5.0? Which observable result would you compare with 2.4.0?

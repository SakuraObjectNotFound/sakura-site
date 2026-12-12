---
title: "together 2.21.0 · FineTuningResource.create adds the named parameter early_stopping_enabled"
description: "Comparing the 2.20.0 and 2.21.0 Python distributions reveals a change to FineTuningResource.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/together/2.21.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.20.0 和 2.21.0 两份 Python 发行文件，FineTuningResource.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.20.0 with 2.21.0

Compare the signature of `together.resources.fine_tuning.FineTuningResource.create` in 2.20.0 and 2.21.0. Start with the arguments your application passes by name.

- New named parameters · `early_stopping_enabled`, `early_stopping_patience`, `early_stopping_min_delta`, `early_stopping_warmup_evals`

## Inspect both wheels

The comparison uses `together-2.20.0-py3-none-any.whl` and `together-2.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-2.20.0-py3-none-any.whl" "together.resources.fine_tuning.FineTuningResource.create"
python inspect_ai_wheel.py "together-2.21.0-py3-none-any.whl" "together.resources.fine_tuning.FineTuningResource.create"
```

[PyPI · 2.20.0 · 2026-06-29](https://pypi.org/project/together/2.20.0/#files) · [PyPI · 2.21.0 · 2026-06-29](https://pypi.org/project/together/2.21.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `early_stopping_enabled` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create` use when you omit `early_stopping_enabled` in 2.21.0? Which observable result would you compare with 2.20.0?

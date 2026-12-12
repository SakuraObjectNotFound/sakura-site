---
title: "accelerate 1.15.0 · fsdp_utils.load_fsdp_model adds the named parameter use_dcp"
description: "Comparing the 1.14.0 and 1.15.0 Python distributions reveals a change to fsdp_utils.load_fsdp_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-09", "source": "https://pypi.org/project/accelerate/1.15.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 accelerate 的 1.14.0 和 1.15.0 两份 Python 发行文件，fsdp_utils.load_fsdp_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `accelerate.utils.fsdp_utils.load_fsdp_model` shows the following differences.

- New named parameters · `use_dcp`

## How to check the evidence

The comparison uses `accelerate-1.14.0-py3-none-any.whl` and `accelerate-1.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "accelerate-1.14.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.load_fsdp_model"
python inspect_ai_wheel.py "accelerate-1.15.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.load_fsdp_model"
```

[PyPI · 1.14.0 · 2026-06-11](https://pypi.org/project/accelerate/1.14.0/#files) · [PyPI · 1.15.0 · 2026-09-09](https://pypi.org/project/accelerate/1.15.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `use_dcp` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

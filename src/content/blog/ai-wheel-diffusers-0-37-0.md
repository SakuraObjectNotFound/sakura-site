---
title: "diffusers 0.37.0 · pipeline_loading_utils.load_sub_model adds the named parameter disable_mmap"
description: "Comparing the 0.36.0 and 0.37.0 Python distributions reveals a change to pipeline_loading_utils.load_sub_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-05", "source": "https://pypi.org/project/diffusers/0.37.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 diffusers 的 0.36.0 和 0.37.0 两份 Python 发行文件，pipeline_loading_utils.load_sub_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `diffusers.pipelines.pipeline_loading_utils.load_sub_model` shows the following differences.

- New named parameters · `disable_mmap`
- New names without a default · `disable_mmap`

## How to check the evidence

The comparison uses `diffusers-0.36.0-py3-none-any.whl` and `diffusers-0.37.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.36.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.37.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.36.0 · 2025-12-08](https://pypi.org/project/diffusers/0.36.0/#files) · [PyPI · 0.37.0 · 2026-03-05](https://pypi.org/project/diffusers/0.37.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `disable_mmap` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

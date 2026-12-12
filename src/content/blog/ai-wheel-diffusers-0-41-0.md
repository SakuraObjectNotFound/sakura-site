---
title: "diffusers 0.41.0 · model_loading_utils.load_state_dict drops the named parameter dduf_entries"
description: "Comparing the 0.40.0 and 0.41.0 Python distributions reveals a change to model_loading_utils.load_state_dict. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/diffusers/0.41.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 diffusers 的 0.40.0 和 0.41.0 两份 Python 发行文件，model_loading_utils.load_state_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `diffusers.models.model_loading_utils.load_state_dict` shows the following differences.

- Names found only in the earlier definition · `dduf_entries`

## How to check the evidence

The comparison uses `diffusers-0.40.0-py3-none-any.whl` and `diffusers-0.41.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.40.0-py3-none-any.whl" "diffusers.models.model_loading_utils.load_state_dict"
python inspect_ai_wheel.py "diffusers-0.41.0-py3-none-any.whl" "diffusers.models.model_loading_utils.load_state_dict"
```

[PyPI · 0.40.0 · 2026-08-20](https://pypi.org/project/diffusers/0.40.0/#files) · [PyPI · 0.41.0 · 2026-10-06](https://pypi.org/project/diffusers/0.41.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `dduf_entries` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

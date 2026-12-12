---
title: "diffusers 0.43.0 · pipeline_loading_utils.load_sub_model drops the named parameter provider"
description: "Comparing the 0.42.1 and 0.43.0 Python distributions reveals a change to pipeline_loading_utils.load_sub_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-12", "source": "https://pypi.org/project/diffusers/0.43.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 diffusers 的 0.42.1 和 0.43.0 两份 Python 发行文件，pipeline_loading_utils.load_sub_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.42.1 with 0.43.0

Compare the signature of `diffusers.pipelines.pipeline_loading_utils.load_sub_model` in 0.42.1 and 0.43.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `provider`, `sess_options`, `provider_options`
- Names formerly required in the definition · `provider`, `sess_options`, `provider_options`

## Inspect both wheels

The comparison uses `diffusers-0.42.1-py3-none-any.whl` and `diffusers-0.43.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.42.1-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.43.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.42.1 · 2026-10-27](https://pypi.org/project/diffusers/0.42.1/#files) · [PyPI · 0.43.0 · 2026-11-12](https://pypi.org/project/diffusers/0.43.0/#files)

## A regression check for your project

Search your call sites for `provider`. Trace one value through the wrapper down to `load_sub_model`. Test the call with the same input on 0.42.1 and 0.43.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `provider` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `provider` go when you replay a call to `load_sub_model` against 0.43.0? Check the wrapper as well as the function signature.

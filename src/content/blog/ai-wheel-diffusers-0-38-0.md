---
title: "diffusers 0.38.0 · pipeline_loading_utils.load_sub_model adds the named parameter use_flashpack"
description: "Comparing the 0.37.1 and 0.38.0 Python distributions reveals a change to pipeline_loading_utils.load_sub_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-01", "source": "https://pypi.org/project/diffusers/0.38.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 diffusers 的 0.37.1 和 0.38.0 两份 Python 发行文件，pipeline_loading_utils.load_sub_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.37.1 with 0.38.0

Compare the signature of `diffusers.pipelines.pipeline_loading_utils.load_sub_model` in 0.37.1 and 0.38.0. Start with the arguments your application passes by name.

- New named parameters · `use_flashpack`, `trust_remote_code`

## Inspect both wheels

The comparison uses `diffusers-0.37.1-py3-none-any.whl` and `diffusers-0.38.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.37.1-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.37.1 · 2026-03-25](https://pypi.org/project/diffusers/0.37.1/#files) · [PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files)

## A regression check for your project

Take a working 0.37.1 call to `load_sub_model` and repeat it on 0.38.0 with the same arguments. Then pass `use_flashpack` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.38.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `use_flashpack` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_sub_model` use when you omit `use_flashpack` in 0.38.0? Which observable result would you compare with 0.37.1?

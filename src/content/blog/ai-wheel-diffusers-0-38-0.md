---
title: "diffusers 0.38.0 · pipeline_loading_utils.load_sub_model adds the named parameter use_flashpack"
description: "Zoom past the package name and into the signature to spot this one. pipeline_loading_utils.load_sub_model names use_flashpack explicitly in diffusers 0.38.0. The 0.37.1 signature leaves it off the list."
pubDate: 2026-05-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-01", "source": "https://pypi.org/project/diffusers/0.38.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "只看包名看不出这点变化，放大到函数签名试试。pipeline_loading_utils.load_sub_model 在 diffusers 0.38.0 明列了 use_flashpack，0.37.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.37.1 with 0.38.0

Compare the signature of `diffusers.pipelines.pipeline_loading_utils.load_sub_model` in 0.37.1 and 0.38.0. Start with the arguments your application passes by name.

- New named parameters · `use_flashpack`, `trust_remote_code`

## Inspect both wheels

The comparison uses `diffusers-0.37.1-py3-none-any.whl` and `diffusers-0.38.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "diffusers-0.37.1-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.37.1 · 2026-03-25](https://pypi.org/project/diffusers/0.37.1/#files) · [PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files)

## A regression check for your project

Take a working 0.37.1 call to `load_sub_model` and repeat it on 0.38.0 with the same arguments. Then pass `use_flashpack` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.38.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`diffusers.pipelines.pipeline_loading_utils.load_sub_model` gained `use_flashpack` with a default in 0.38.0. I would first replay the call used in 0.37.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `diffusers.pipelines.pipeline_loading_utils.load_sub_model`? What test would tell you whether it still controls `use_flashpack` after the move from 0.37.1 to 0.38.0?

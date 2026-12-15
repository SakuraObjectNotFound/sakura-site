---
title: "diffusers 0.40.0 · pipeline_loading_utils.load_sub_model adds the named parameter dtype"
description: "Take a before-and-after photo of the parameter list. This name stands out. Compare pipeline_loading_utils.load_sub_model in diffusers 0.39.0 and 0.40.0. The newer signature names dtype explicitly."
pubDate: 2026-08-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-20", "source": "https://pypi.org/project/diffusers/0.40.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。从 diffusers 0.39.0 升到 0.40.0，dtype 出现在 pipeline_loading_utils.load_sub_model 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.39.0 with 0.40.0

Compare the signature of `diffusers.pipelines.pipeline_loading_utils.load_sub_model` in 0.39.0 and 0.40.0. Start with the arguments your application passes by name.

- New named parameters · `dtype`
- Names found only in the earlier definition · `torch_dtype`, `from_flax`
- New names without a default · `dtype`
- Names formerly required in the definition · `torch_dtype`, `from_flax`

## Inspect both wheels

The comparison uses `diffusers-0.39.0-py3-none-any.whl` and `diffusers-0.40.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
python inspect_ai_wheel.py "diffusers-0.40.0-py3-none-any.whl" "diffusers.pipelines.pipeline_loading_utils.load_sub_model"
```

[PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files) · [PyPI · 0.40.0 · 2026-08-20](https://pypi.org/project/diffusers/0.40.0/#files)

## A regression check for your project

Find a call to `load_sub_model` in your tests that worked with 0.39.0. Bind its arguments against the 0.40.0 signature. Record where `dtype` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

`diffusers.pipelines.pipeline_loading_utils.load_sub_model` requires `dtype` in 0.40.0. The name `torch_dtype` from 0.39.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `diffusers.pipelines.pipeline_loading_utils.load_sub_model`? What test would tell you whether it still controls `dtype` after the move from 0.39.0 to 0.40.0?

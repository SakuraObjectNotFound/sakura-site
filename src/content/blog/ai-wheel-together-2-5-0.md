---
title: "together 2.5.0 · fine_tuning.create_finetune_request adds the named parameter random_seed"
description: "Take a before-and-after photo of the parameter list. This name stands out. fine_tuning.create_finetune_request names random_seed explicitly in together 2.5.0. The 2.4.0 signature leaves it off the list."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/together/2.5.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。fine_tuning.create_finetune_request 在 together 2.5.0 明列了 random_seed，2.4.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2.4.0 with 2.5.0

Compare the signature of `together.lib.resources.fine_tuning.create_finetune_request` in 2.4.0 and 2.5.0. Start with the arguments your application passes by name.

- New named parameters · `random_seed`

## Inspect both wheels

The comparison uses `together-2.4.0-py3-none-any.whl` and `together-2.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "together-2.4.0-py3-none-any.whl" "together.lib.resources.fine_tuning.create_finetune_request"
python inspect_ai_wheel.py "together-2.5.0-py3-none-any.whl" "together.lib.resources.fine_tuning.create_finetune_request"
```

[PyPI · 2.4.0 · 2026-03-11](https://pypi.org/project/together/2.4.0/#files) · [PyPI · 2.5.0 · 2026-03-18](https://pypi.org/project/together/2.5.0/#files)

## A regression check for your project

Take a working 2.4.0 call to `create_finetune_request` and repeat it on 2.5.0 with the same arguments. Then pass `random_seed` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.5.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`together.lib.resources.fine_tuning.create_finetune_request` gained `random_seed` with a default in 2.5.0. I would first replay the call used in 2.4.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_finetune_request` use when you omit `random_seed` in 2.5.0? Which observable result would you compare with 2.4.0?

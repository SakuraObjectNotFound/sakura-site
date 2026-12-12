---
title: "timm 1.0.29 · loader.create_loader adds the named parameter input_size_choices"
description: "Comparing the 1.0.28 and 1.0.29 Python distributions reveals a change to loader.create_loader. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-28", "source": "https://pypi.org/project/timm/1.0.29/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.28 和 1.0.29 两份 Python 发行文件，loader.create_loader 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.28 with 1.0.29

Compare the signature of `timm.data.loader.create_loader` in 1.0.28 and 1.0.29. Start with the arguments your application passes by name.

- New named parameters · `input_size_choices`, `batch_size_choices`, `batch_choice_weights`, `batch_choice_seed`, `batch_choice_schedule`, `batch_schedule_epochs`, `batch_schedule_spread`, `batch_schedule_random_mix`, `num_batches`

## Inspect both wheels

The comparison uses `timm-1.0.28-py3-none-any.whl` and `timm-1.0.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "timm-1.0.28-py3-none-any.whl" "timm.data.loader.create_loader"
python inspect_ai_wheel.py "timm-1.0.29-py3-none-any.whl" "timm.data.loader.create_loader"
```

[PyPI · 1.0.28 · 2026-07-11](https://pypi.org/project/timm/1.0.28/#files) · [PyPI · 1.0.29 · 2026-08-28](https://pypi.org/project/timm/1.0.29/#files)

## A regression check for your project

Take a working 1.0.28 call to `create_loader` and repeat it on 1.0.29 with the same arguments. Then pass `input_size_choices` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.29.

[This month in AI](/ai/month/2026-08/)

## Reflections

`timm.data.loader.create_loader` gained `input_size_choices` with a default in 1.0.29. I would first replay the call used in 1.0.28, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `timm.data.loader.create_loader`? What test would tell you whether it still controls `input_size_choices` after the move from 1.0.28 to 1.0.29?

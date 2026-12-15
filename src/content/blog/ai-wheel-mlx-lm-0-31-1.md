---
title: "mlx-lm 0.31.1 · sample_utils.make_logits_processors adds the named parameter presence_penalty"
description: "A new face on the parameter list. Can your wrapper pass it through? sample_utils.make_logits_processors names presence_penalty explicitly in mlx-lm 0.31.1. The 0.30.7 signature leaves it off the list."
pubDate: 2026-03-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://pypi.org/project/mlx-lm/0.31.1/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。sample_utils.make_logits_processors 在 mlx-lm 0.31.1 明列了 presence_penalty，0.30.7 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.30.7 with 0.31.1

Compare the signature of `mlx_lm.sample_utils.make_logits_processors` in 0.30.7 and 0.31.1. Start with the arguments your application passes by name.

- New named parameters · `presence_penalty`, `presence_context_size`, `frequency_penalty`, `frequency_context_size`

## Inspect both wheels

The comparison uses `mlx_lm-0.30.7-py3-none-any.whl` and `mlx_lm-0.31.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.7-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
python inspect_ai_wheel.py "mlx_lm-0.31.1-py3-none-any.whl" "mlx_lm.sample_utils.make_logits_processors"
```

[PyPI · 0.30.7 · 2026-02-12](https://pypi.org/project/mlx-lm/0.30.7/#files) · [PyPI · 0.31.1 · 2026-03-11](https://pypi.org/project/mlx-lm/0.31.1/#files)

## A regression check for your project

Take a working 0.30.7 call to `make_logits_processors` and repeat it on 0.31.1 with the same arguments. Then pass `presence_penalty` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.31.1.

[This month in AI](/ai/month/2026-03/)

## Reflections

`mlx_lm.sample_utils.make_logits_processors` gained `presence_penalty` with a default in 0.31.1. I would first replay the call used in 0.30.7, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlx_lm.sample_utils.make_logits_processors`? What test would tell you whether it still controls `presence_penalty` after the move from 0.30.7 to 0.31.1?

---
title: "mlx-lm 0.30.6 · BatchGenerator.remove adds the named parameter return_prompt_caches"
description: "This name now answers roll call in the signature. BatchGenerator.remove names return_prompt_caches explicitly in mlx-lm 0.30.6. The 0.30.5 signature leaves it off the list."
pubDate: 2026-02-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://pypi.org/project/mlx-lm/0.30.6/#files", "publisher": "mlx-lm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。BatchGenerator.remove 在 mlx-lm 0.30.6 明列了 return_prompt_caches，0.30.5 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.30.5 with 0.30.6

Compare the signature of `mlx_lm.generate.BatchGenerator.remove` in 0.30.5 and 0.30.6. Start with the arguments your application passes by name.

- New named parameters · `return_prompt_caches`

## Inspect both wheels

The comparison uses `mlx_lm-0.30.5-py3-none-any.whl` and `mlx_lm-0.30.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_lm-0.30.5-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.remove"
python inspect_ai_wheel.py "mlx_lm-0.30.6-py3-none-any.whl" "mlx_lm.generate.BatchGenerator.remove"
```

[PyPI · 0.30.5 · 2026-01-25](https://pypi.org/project/mlx-lm/0.30.5/#files) · [PyPI · 0.30.6 · 2026-02-04](https://pypi.org/project/mlx-lm/0.30.6/#files)

## A regression check for your project

Take a working 0.30.5 call to `remove` and repeat it on 0.30.6 with the same arguments. Then pass `return_prompt_caches` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.30.6.

[This month in AI](/ai/month/2026-02/)

## Reflections

`mlx_lm.generate.BatchGenerator.remove` gained `return_prompt_caches` with a default in 0.30.6. I would first replay the call used in 0.30.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `remove` use when you omit `return_prompt_caches` in 0.30.6? Which observable result would you compare with 0.30.5?

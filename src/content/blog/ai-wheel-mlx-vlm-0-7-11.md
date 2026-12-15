---
title: "mlx-vlm 0.7.11 · app.get_cached_model adds the named parameter revision"
description: "Wrote your own list of allowed arguments? Time to dust it off. app.get_cached_model names revision explicitly in mlx-vlm 0.7.11. The 0.7.10 signature leaves it off the list."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/mlx-vlm/0.7.11/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。app.get_cached_model 在 mlx-vlm 0.7.11 明列了 revision，0.7.10 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.7.10 with 0.7.11

Compare the signature of `mlx_vlm.server.app.get_cached_model` in 0.7.10 and 0.7.11. Start with the arguments your application passes by name.

- New named parameters · `revision`

## Inspect both wheels

The comparison uses `mlx_vlm-0.7.10-py3-none-any.whl` and `mlx_vlm-0.7.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.7.10-py3-none-any.whl" "mlx_vlm.server.app.get_cached_model"
python inspect_ai_wheel.py "mlx_vlm-0.7.11-py3-none-any.whl" "mlx_vlm.server.app.get_cached_model"
```

[PyPI · 0.7.10 · 2026-10-21](https://pypi.org/project/mlx-vlm/0.7.10/#files) · [PyPI · 0.7.11 · 2026-10-28](https://pypi.org/project/mlx-vlm/0.7.11/#files)

## A regression check for your project

Take a working 0.7.10 call to `get_cached_model` and repeat it on 0.7.11 with the same arguments. Then pass `revision` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.7.11.

[This month in AI](/ai/month/2026-10/)

## Reflections

`mlx_vlm.server.app.get_cached_model` gained `revision` with a default in 0.7.11. I would first replay the call used in 0.7.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_cached_model` use when you omit `revision` in 0.7.11? Which observable result would you compare with 0.7.10?

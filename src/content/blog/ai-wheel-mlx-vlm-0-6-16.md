---
title: "mlx-vlm 0.6.16 · convert.convert adds the named parameter mtp"
description: "convert.convert names mtp explicitly in mlx-vlm 0.6.16. The 0.6.15 signature leaves it off the list. Give your editor’s completion list a second look."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/mlx-vlm/0.6.16/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "convert.convert 在 mlx-vlm 0.6.16 明列了 mtp，0.6.15 的签名没列这一项。编辑器的补全名单可以多看一眼了。"
updatedDate: 2026-12-12
---

## Comparing 0.6.15 with 0.6.16

Compare the signature of `mlx_vlm.convert.convert` in 0.6.15 and 0.6.16. Start with the arguments your application passes by name.

- New named parameters · `mtp`, `mtp_output`

## Inspect both wheels

The comparison uses `mlx_vlm-0.6.15-py3-none-any.whl` and `mlx_vlm-0.6.16-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.15-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.16-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.15 · 2026-08-18](https://pypi.org/project/mlx-vlm/0.6.15/#files) · [PyPI · 0.6.16 · 2026-08-24](https://pypi.org/project/mlx-vlm/0.6.16/#files)

## A regression check for your project

Take a working 0.6.15 call to `convert` and repeat it on 0.6.16 with the same arguments. Then pass `mtp` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.16.

[This month in AI](/ai/month/2026-08/)

## Reflections

`mlx_vlm.convert.convert` gained `mtp` with a default in 0.6.16. I would first replay the call used in 0.6.15, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlx_vlm.convert.convert`? What test would tell you whether it still controls `mtp` after the move from 0.6.15 to 0.6.16?

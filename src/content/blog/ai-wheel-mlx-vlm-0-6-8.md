---
title: "mlx-vlm 0.6.8 · convert.convert adds the named parameter quant_method"
description: "Compare convert.convert in mlx-vlm 0.6.7 and 0.6.8. The newer signature names quant_method explicitly. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://pypi.org/project/mlx-vlm/0.6.8/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 mlx-vlm 0.6.7 升到 0.6.8，quant_method 出现在 convert.convert 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 0.6.7 with 0.6.8

Compare the signature of `mlx_vlm.convert.convert` in 0.6.7 and 0.6.8. Start with the arguments your application passes by name.

- New named parameters · `quant_method`, `calibration`, `calibration_data`

## Inspect both wheels

The comparison uses `mlx_vlm-0.6.7-py3-none-any.whl` and `mlx_vlm-0.6.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.7-py3-none-any.whl" "mlx_vlm.convert.convert"
python inspect_ai_wheel.py "mlx_vlm-0.6.8-py3-none-any.whl" "mlx_vlm.convert.convert"
```

[PyPI · 0.6.7 · 2026-07-23](https://pypi.org/project/mlx-vlm/0.6.7/#files) · [PyPI · 0.6.8 · 2026-07-27](https://pypi.org/project/mlx-vlm/0.6.8/#files)

## A regression check for your project

Take a working 0.6.7 call to `convert` and repeat it on 0.6.8 with the same arguments. Then pass `quant_method` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.8.

[This month in AI](/ai/month/2026-07/)

## Reflections

`mlx_vlm.convert.convert` gained `quant_method` with a default in 0.6.8. I would first replay the call used in 0.6.7, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlx_vlm.convert.convert`? What test would tell you whether it still controls `quant_method` after the move from 0.6.7 to 0.6.8?

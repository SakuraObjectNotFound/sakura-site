---
title: "mlx-vlm 0.4.3 · generate.run_image adds the named parameter annotator_name"
description: "Comparing the 0.4.2 and 0.4.3 Python distributions reveals a change to generate.run_image. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/mlx-vlm/0.4.3/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.4.2 和 0.4.3 两份 Python 发行文件，generate.run_image 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.4.2 with 0.4.3

Compare the signature of `mlx_vlm.models.sam3.generate.run_image` in 0.4.2 and 0.4.3. Start with the arguments your application passes by name.

- New named parameters · `annotator_name`, `opacity`, `contour_thickness`

## Inspect both wheels

The comparison uses `mlx_vlm-0.4.2-py3-none-any.whl` and `mlx_vlm-0.4.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.4.2-py3-none-any.whl" "mlx_vlm.models.sam3.generate.run_image"
python inspect_ai_wheel.py "mlx_vlm-0.4.3-py3-none-any.whl" "mlx_vlm.models.sam3.generate.run_image"
```

[PyPI · 0.4.2 · 2026-03-28](https://pypi.org/project/mlx-vlm/0.4.2/#files) · [PyPI · 0.4.3 · 2026-04-02](https://pypi.org/project/mlx-vlm/0.4.3/#files)

## A regression check for your project

Take a working 0.4.2 call to `run_image` and repeat it on 0.4.3 with the same arguments. Then pass `annotator_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.4.3.

[This month in AI](/ai/month/2026-04/)

## Reflections

`mlx_vlm.models.sam3.generate.run_image` gained `annotator_name` with a default in 0.4.3. I would first replay the call used in 0.4.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlx_vlm.models.sam3.generate.run_image`? What test would tell you whether it still controls `annotator_name` after the move from 0.4.2 to 0.4.3?

---
title: "torchao 0.16.0 · mx_mm.forward adds the named parameter mxfp8_dim0_cast_kernel_choice"
description: "Comparing the 0.15.0 and 0.16.0 Python distributions reveals a change to mx_mm.forward. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/torchao/0.16.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchao 的 0.15.0 和 0.16.0 两份 Python 发行文件，mx_mm.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.15.0 with 0.16.0

Compare the signature of `torchao.prototype.mx_formats.mx_linear.mx_mm.forward` in 0.15.0 and 0.16.0. Start with the arguments your application passes by name.

- New named parameters · `mxfp8_dim0_cast_kernel_choice`, `mxfp8_dim1_cast_kernel_choice`
- Names found only in the earlier definition · `mxfp8_cast_kernel_choice`
- New names without a default · `mxfp8_dim0_cast_kernel_choice`, `mxfp8_dim1_cast_kernel_choice`
- Names formerly required in the definition · `mxfp8_cast_kernel_choice`

## Inspect both wheels

The comparison uses `torchao-0.15.0-py3-none-any.whl` and `torchao-0.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "torchao-0.15.0-py3-none-any.whl" "torchao.prototype.mx_formats.mx_linear.mx_mm.forward"
python inspect_ai_wheel.py "torchao-0.16.0-py3-none-any.whl" "torchao.prototype.mx_formats.mx_linear.mx_mm.forward"
```

[PyPI · 0.15.0 · 2025-12-18](https://pypi.org/project/torchao/0.15.0/#files) · [PyPI · 0.16.0 · 2026-02-10](https://pypi.org/project/torchao/0.16.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `mxfp8_dim0_cast_kernel_choice` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `mxfp8_dim0_cast_kernel_choice`? What should happen if it reaches `forward` without that value?

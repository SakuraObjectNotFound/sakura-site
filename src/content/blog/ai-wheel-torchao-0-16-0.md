---
title: "torchao 0.16.0 · mx_mm.forward adds the named parameter mxfp8_dim0_cast_kernel_choice"
description: "A new face on the parameter list. Can your wrapper pass it through? mx_mm.forward names mxfp8_dim0_cast_kernel_choice explicitly in torchao 0.16.0. The 0.15.0 signature leaves it off the list."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/torchao/0.16.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。mx_mm.forward 在 torchao 0.16.0 明列了 mxfp8_dim0_cast_kernel_choice，0.15.0 的签名没列这一项。"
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

```shell
python inspect_ai_wheel.py "torchao-0.15.0-py3-none-any.whl" "torchao.prototype.mx_formats.mx_linear.mx_mm.forward"
python inspect_ai_wheel.py "torchao-0.16.0-py3-none-any.whl" "torchao.prototype.mx_formats.mx_linear.mx_mm.forward"
```

[PyPI · 0.15.0 · 2025-12-18](https://pypi.org/project/torchao/0.15.0/#files) · [PyPI · 0.16.0 · 2026-02-10](https://pypi.org/project/torchao/0.16.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`torchao.prototype.mx_formats.mx_linear.mx_mm.forward` requires `mxfp8_dim0_cast_kernel_choice` in 0.16.0. The name `mxfp8_cast_kernel_choice` from 0.15.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `torchao.prototype.mx_formats.mx_linear.mx_mm.forward`? What test would tell you whether it still controls `mxfp8_dim0_cast_kernel_choice` after the move from 0.15.0 to 0.16.0?

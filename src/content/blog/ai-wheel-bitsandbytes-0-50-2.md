---
title: "bitsandbytes 0.50.2 · kernels_4bit.quantize_fp4_blockwise_kernel adds the named parameter absmax_elements"
description: "Comparing the 0.50.1 and 0.50.2 Python distributions reveals a change to kernels_4bit.quantize_fp4_blockwise_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/bitsandbytes/0.50.2/#files", "publisher": "bitsandbytes · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 bitsandbytes 的 0.50.1 和 0.50.2 两份 Python 发行文件，kernels_4bit.quantize_fp4_blockwise_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.50.1 with 0.50.2

Compare the signature of `bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel` in 0.50.1 and 0.50.2. Start with the arguments your application passes by name.

- New named parameters · `absmax_elements`
- New names without a default · `absmax_elements`

## Inspect both wheels

The comparison uses `bitsandbytes-0.50.1-py3-none-macosx_14_0_arm64.whl` and `bitsandbytes-0.50.2-py3-none-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "bitsandbytes-0.50.1-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel"
python inspect_ai_wheel.py "bitsandbytes-0.50.2-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel"
```

[PyPI · 0.50.1 · 2026-08-13](https://pypi.org/project/bitsandbytes/0.50.1/#files) · [PyPI · 0.50.2 · 2026-08-27](https://pypi.org/project/bitsandbytes/0.50.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `absmax_elements` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `absmax_elements`? What should happen if it reaches `quantize_fp4_blockwise_kernel` without that value?

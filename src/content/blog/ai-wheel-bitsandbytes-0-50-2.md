---
title: "bitsandbytes 0.50.2 · kernels_4bit.quantize_fp4_blockwise_kernel adds the named parameter absmax_elements"
description: "Start this round of spot the difference inside the parentheses. bitsandbytes 0.50.2 adds absmax_elements to the named parameters of kernels_4bit.quantize_fp4_blockwise_kernel compared with 0.50.1."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/bitsandbytes/0.50.2/#files", "publisher": "bitsandbytes · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。bitsandbytes 0.50.1 → 0.50.2，kernels_4bit.quantize_fp4_blockwise_kernel 新增显式参数 absmax_elements。"
updatedDate: 2026-12-12
---

## Comparing 0.50.1 with 0.50.2

Compare the signature of `bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel` in 0.50.1 and 0.50.2. Start with the arguments your application passes by name.

- New named parameters · `absmax_elements`
- New names without a default · `absmax_elements`

## Inspect both wheels

The comparison uses `bitsandbytes-0.50.1-py3-none-macosx_14_0_arm64.whl` and `bitsandbytes-0.50.2-py3-none-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "bitsandbytes-0.50.1-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel"
python inspect_ai_wheel.py "bitsandbytes-0.50.2-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel"
```

[PyPI · 0.50.1 · 2026-08-13](https://pypi.org/project/bitsandbytes/0.50.1/#files) · [PyPI · 0.50.2 · 2026-08-27](https://pypi.org/project/bitsandbytes/0.50.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would keep one call to `bitsandbytes.backends.triton.kernels_4bit.quantize_fp4_blockwise_kernel` that omits `absmax_elements`. The 0.50.1 signature did not require it, but 0.50.2 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `absmax_elements`? What should happen if it reaches `quantize_fp4_blockwise_kernel` without that value?

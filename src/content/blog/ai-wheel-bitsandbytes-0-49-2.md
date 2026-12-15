---
title: "bitsandbytes 0.49.2 · kernels_4bit.dequant_fp4_kernel adds the named parameter num_output_elements"
description: "Meet the new arrival. Did it bring a default? Compare kernels_4bit.dequant_fp4_kernel in bitsandbytes 0.49.1 and 0.49.2. The newer signature names num_output_elements explicitly."
pubDate: 2026-02-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-16", "source": "https://pypi.org/project/bitsandbytes/0.49.2/#files", "publisher": "bitsandbytes · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？从 bitsandbytes 0.49.1 升到 0.49.2，num_output_elements 出现在 kernels_4bit.dequant_fp4_kernel 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.49.1 with 0.49.2

Compare the signature of `bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel` in 0.49.1 and 0.49.2. Start with the arguments your application passes by name.

- New named parameters · `num_output_elements`
- New names without a default · `num_output_elements`

## Inspect both wheels

The comparison uses `bitsandbytes-0.49.1-py3-none-macosx_14_0_arm64.whl` and `bitsandbytes-0.49.2-py3-none-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "bitsandbytes-0.49.1-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel"
python inspect_ai_wheel.py "bitsandbytes-0.49.2-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel"
```

[PyPI · 0.49.1 · 2026-01-08](https://pypi.org/project/bitsandbytes/0.49.1/#files) · [PyPI · 0.49.2 · 2026-02-16](https://pypi.org/project/bitsandbytes/0.49.2/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would keep one call to `bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel` that omits `num_output_elements`. The 0.49.1 signature did not require it, but 0.49.2 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `num_output_elements`? What should happen if it reaches `dequant_fp4_kernel` without that value?

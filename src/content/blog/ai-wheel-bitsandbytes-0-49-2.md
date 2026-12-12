---
title: "bitsandbytes 0.49.2 · kernels_4bit.dequant_fp4_kernel adds the named parameter num_output_elements"
description: "Comparing the 0.49.1 and 0.49.2 Python distributions reveals a change to kernels_4bit.dequant_fp4_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-16", "source": "https://pypi.org/project/bitsandbytes/0.49.2/#files", "publisher": "bitsandbytes · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 bitsandbytes 的 0.49.1 和 0.49.2 两份 Python 发行文件，kernels_4bit.dequant_fp4_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.49.1 with 0.49.2

Compare the signature of `bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel` in 0.49.1 and 0.49.2. Start with the arguments your application passes by name.

- New named parameters · `num_output_elements`
- New names without a default · `num_output_elements`

## Inspect both wheels

The comparison uses `bitsandbytes-0.49.1-py3-none-macosx_14_0_arm64.whl` and `bitsandbytes-0.49.2-py3-none-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "bitsandbytes-0.49.1-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel"
python inspect_ai_wheel.py "bitsandbytes-0.49.2-py3-none-macosx_14_0_arm64.whl" "bitsandbytes.backends.triton.kernels_4bit.dequant_fp4_kernel"
```

[PyPI · 0.49.1 · 2026-01-08](https://pypi.org/project/bitsandbytes/0.49.1/#files) · [PyPI · 0.49.2 · 2026-02-16](https://pypi.org/project/bitsandbytes/0.49.2/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `num_output_elements` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `num_output_elements`? What should happen if it reaches `dequant_fp4_kernel` without that value?

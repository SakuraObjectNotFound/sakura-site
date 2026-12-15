---
title: "torchao 0.17.0 · kernels.triton_fp8_blockwise_act_quant_lhs_kernel adds the named parameter FP8_MAX"
description: "A new face on the parameter list. Can your wrapper pass it through? Compare kernels.triton_fp8_blockwise_act_quant_lhs_kernel in torchao 0.16.0 and 0.17.0. The newer signature names FP8_MAX explicitly."
pubDate: 2026-03-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-30", "source": "https://pypi.org/project/torchao/0.17.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。从 torchao 0.16.0 升到 0.17.0，FP8_MAX 出现在 kernels.triton_fp8_blockwise_act_quant_lhs_kernel 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.16.0 with 0.17.0

Compare the signature of `torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel` in 0.16.0 and 0.17.0. Start with the arguments your application passes by name.

- New named parameters · `FP8_MAX`
- New names without a default · `FP8_MAX`

## Inspect both wheels

The comparison uses `torchao-0.16.0-py3-none-any.whl` and `torchao-0.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchao-0.16.0-py3-none-any.whl" "torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel"
python inspect_ai_wheel.py "torchao-0.17.0-py3-none-any.whl" "torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel"
```

[PyPI · 0.16.0 · 2026-02-10](https://pypi.org/project/torchao/0.16.0/#files) · [PyPI · 0.17.0 · 2026-03-30](https://pypi.org/project/torchao/0.17.0/#files)

## A regression check for your project

Find a call to `triton_fp8_blockwise_act_quant_lhs_kernel` in your tests that worked with 0.16.0. Bind its arguments against the 0.17.0 signature. Record where `FP8_MAX` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would keep one call to `torchao.prototype.blockwise_fp8_training.kernels.triton_fp8_blockwise_act_quant_lhs_kernel` that omits `FP8_MAX`. The 0.16.0 signature did not require it, but 0.17.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `FP8_MAX`? What should happen if it reaches `triton_fp8_blockwise_act_quant_lhs_kernel` without that value?

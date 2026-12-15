---
title: "optimum-executorch 1.1.0 · quantization.quantize_model_ adds the named parameter qparams_algorithm"
description: "Wrote your own list of allowed arguments? Time to dust it off. quantization.quantize_model_ names qparams_algorithm explicitly in optimum-executorch 1.1.0. The 0.1.0 signature leaves it off the list."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/optimum-executorch/1.1.0/#files", "publisher": "optimum-executorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。quantization.quantize_model_ 在 optimum-executorch 1.1.0 明列了 qparams_algorithm，0.1.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.1.0 with 1.1.0

Compare the signature of `optimum.exporters.executorch.quantization.quantize_model_` in 0.1.0 and 1.1.0. Start with the arguments your application passes by name.

- New named parameters · `qparams_algorithm`

## Inspect both wheels

The comparison uses `optimum_executorch-0.1.0-py3-none-any.whl` and `optimum_executorch-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "optimum_executorch-0.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
python inspect_ai_wheel.py "optimum_executorch-1.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
```

[PyPI · 0.1.0 · 2025-11-05](https://pypi.org/project/optimum-executorch/0.1.0/#files) · [PyPI · 1.1.0 · 2026-02-10](https://pypi.org/project/optimum-executorch/1.1.0/#files)

## A regression check for your project

Take a working 0.1.0 call to `quantize_model_` and repeat it on 1.1.0 with the same arguments. Then pass `qparams_algorithm` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.1.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`optimum.exporters.executorch.quantization.quantize_model_` gained `qparams_algorithm` with a default in 1.1.0. I would first replay the call used in 0.1.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `quantize_model_` use when you omit `qparams_algorithm` in 1.1.0? Which observable result would you compare with 0.1.0?

---
title: "optimum-executorch 1.1.0 · quantization.quantize_model_ adds the named parameter qparams_algorithm"
description: "Comparing the 0.1.0 and 1.1.0 Python distributions reveals a change to quantization.quantize_model_. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/optimum-executorch/1.1.0/#files", "publisher": "optimum-executorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-executorch 的 0.1.0 和 1.1.0 两份 Python 发行文件，quantization.quantize_model_ 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `optimum.exporters.executorch.quantization.quantize_model_` shows the following differences.

- New named parameters · `qparams_algorithm`

## How to check the evidence

The comparison uses `optimum_executorch-0.1.0-py3-none-any.whl` and `optimum_executorch-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_executorch-0.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
python inspect_ai_wheel.py "optimum_executorch-1.1.0-py3-none-any.whl" "optimum.exporters.executorch.quantization.quantize_model_"
```

[PyPI · 0.1.0 · 2025-11-05](https://pypi.org/project/optimum-executorch/0.1.0/#files) · [PyPI · 1.1.0 · 2026-02-10](https://pypi.org/project/optimum-executorch/1.1.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `qparams_algorithm` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

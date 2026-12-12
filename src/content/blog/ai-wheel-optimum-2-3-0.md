---
title: "optimum 2.3.0 · quantizer.load_quantized_model drops the named parameter max_input_length"
description: "Comparing the 2.2.0 and 2.3.0 Python distributions reveals a change to quantizer.load_quantized_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/optimum/2.3.0/#files", "publisher": "optimum · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum 的 2.2.0 和 2.3.0 两份 Python 发行文件，quantizer.load_quantized_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.2.0 with 2.3.0

Compare the signature of `optimum.gptq.quantizer.load_quantized_model` in 2.2.0 and 2.3.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `max_input_length`

## Inspect both wheels

The comparison uses `optimum-2.2.0-py3-none-any.whl` and `optimum-2.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum-2.2.0-py3-none-any.whl" "optimum.gptq.quantizer.load_quantized_model"
python inspect_ai_wheel.py "optimum-2.3.0-py3-none-any.whl" "optimum.gptq.quantizer.load_quantized_model"
```

[PyPI · 2.2.0 · 2026-06-09](https://pypi.org/project/optimum/2.2.0/#files) · [PyPI · 2.3.0 · 2026-08-04](https://pypi.org/project/optimum/2.3.0/#files)

## A regression check for your project

Search your call sites for `max_input_length`. Trace one value through the wrapper down to `load_quantized_model`. Test the call with the same input on 2.2.0 and 2.3.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `max_input_length` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `max_input_length` go when you replay a call to `load_quantized_model` against 2.3.0? Check the wrapper as well as the function signature.

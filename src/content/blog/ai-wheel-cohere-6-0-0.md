---
title: "cohere 6.0.0 · FinetuningClient.update_finetuned_model drops the named parameter status"
description: "Comparing the 5.21.1 and 6.0.0 Python distributions reveals a change to FinetuningClient.update_finetuned_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/cohere/6.0.0/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cohere 的 5.21.1 和 6.0.0 两份 Python 发行文件，FinetuningClient.update_finetuned_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.21.1 with 6.0.0

Compare the signature of `cohere.finetuning.client.FinetuningClient.update_finetuned_model` in 5.21.1 and 6.0.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `status`

## Inspect both wheels

The comparison uses `cohere-5.21.1-py3-none-any.whl` and `cohere-6.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-5.21.1-py3-none-any.whl" "cohere.finetuning.client.FinetuningClient.update_finetuned_model"
python inspect_ai_wheel.py "cohere-6.0.0-py3-none-any.whl" "cohere.finetuning.client.FinetuningClient.update_finetuned_model"
```

[PyPI · 5.21.1 · 2026-03-26](https://pypi.org/project/cohere/5.21.1/#files) · [PyPI · 6.0.0 · 2026-04-08](https://pypi.org/project/cohere/6.0.0/#files)

## A regression check for your project

Search your call sites for `status`. Trace one value through the wrapper down to `update_finetuned_model`. Test the call with the same input on 5.21.1 and 6.0.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `status` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `status` go when you replay a call to `update_finetuned_model` against 6.0.0? Check the wrapper as well as the function signature.

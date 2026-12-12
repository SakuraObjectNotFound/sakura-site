---
title: "keras-hub 0.30.0 · CachedMultiHeadAttention.call adds the named parameter return_attention_scores"
description: "Comparing the 0.29.1 and 0.30.0 Python distributions reveals a change to CachedMultiHeadAttention.call. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://pypi.org/project/keras-hub/0.30.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras-hub 的 0.29.1 和 0.30.0 两份 Python 发行文件，CachedMultiHeadAttention.call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.29.1 with 0.30.0

Compare the signature of `keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call` in 0.29.1 and 0.30.0. Start with the arguments your application passes by name.

- New named parameters · `return_attention_scores`

## Inspect both wheels

The comparison uses `keras_hub-0.29.1-py3-none-any.whl` and `keras_hub-0.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras_hub-0.29.1-py3-none-any.whl" "keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call"
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call"
```

[PyPI · 0.29.1 · 2026-06-02](https://pypi.org/project/keras-hub/0.29.1/#files) · [PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files)

## A regression check for your project

Take a working 0.29.1 call to `call` and repeat it on 0.30.0 with the same arguments. Then pass `return_attention_scores` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.30.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `return_attention_scores` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `call` use when you omit `return_attention_scores` in 0.30.0? Which observable result would you compare with 0.29.1?

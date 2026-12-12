---
title: "keras-hub 0.32.0 · T5TransformerLayer.call adds the named parameter self_attention_cache"
description: "Comparing the 0.31.1 and 0.32.0 Python distributions reveals a change to T5TransformerLayer.call. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/keras-hub/0.32.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras-hub 的 0.31.1 和 0.32.0 两份 Python 发行文件，T5TransformerLayer.call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call` shows the following differences.

- New named parameters · `self_attention_cache`, `self_attention_cache_update_index`, `cross_attention_cache`, `cross_attention_cache_update_index`

## How to check the evidence

The comparison uses `keras_hub-0.31.1-py3-none-any.whl` and `keras_hub-0.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras_hub-0.31.1-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
python inspect_ai_wheel.py "keras_hub-0.32.0-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
```

[PyPI · 0.31.1 · 2026-08-22](https://pypi.org/project/keras-hub/0.31.1/#files) · [PyPI · 0.32.0 · 2026-09-18](https://pypi.org/project/keras-hub/0.32.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `self_attention_cache` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

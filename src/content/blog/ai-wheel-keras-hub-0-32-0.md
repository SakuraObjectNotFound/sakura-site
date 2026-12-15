---
title: "keras-hub 0.32.0 · T5TransformerLayer.call adds the named parameter self_attention_cache"
description: "Compare T5TransformerLayer.call in keras-hub 0.31.1 and 0.32.0. The newer signature names self_attention_cache explicitly. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/keras-hub/0.32.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "从 keras-hub 0.31.1 升到 0.32.0，self_attention_cache 出现在 T5TransformerLayer.call 的显式形参里。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 0.31.1 with 0.32.0

Compare the signature of `keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call` in 0.31.1 and 0.32.0. Start with the arguments your application passes by name.

- New named parameters · `self_attention_cache`, `self_attention_cache_update_index`, `cross_attention_cache`, `cross_attention_cache_update_index`

## Inspect both wheels

The comparison uses `keras_hub-0.31.1-py3-none-any.whl` and `keras_hub-0.32.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.31.1-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
python inspect_ai_wheel.py "keras_hub-0.32.0-py3-none-any.whl" "keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call"
```

[PyPI · 0.31.1 · 2026-08-22](https://pypi.org/project/keras-hub/0.31.1/#files) · [PyPI · 0.32.0 · 2026-09-18](https://pypi.org/project/keras-hub/0.32.0/#files)

## A regression check for your project

Take a working 0.31.1 call to `call` and repeat it on 0.32.0 with the same arguments. Then pass `self_attention_cache` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.32.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call` gained `self_attention_cache` with a default in 0.32.0. I would first replay the call used in 0.31.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `keras_hub.src.models.t5.t5_transformer_layer.T5TransformerLayer.call`? What test would tell you whether it still controls `self_attention_cache` after the move from 0.31.1 to 0.32.0?

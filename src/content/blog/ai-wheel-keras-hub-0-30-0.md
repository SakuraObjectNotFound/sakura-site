---
title: "keras-hub 0.30.0 · CachedMultiHeadAttention.call adds the named parameter return_attention_scores"
description: "A new name in the signature. Check the small print before filling it in. CachedMultiHeadAttention.call names return_attention_scores explicitly in keras-hub 0.30.0. The 0.29.1 signature leaves it off the list."
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://pypi.org/project/keras-hub/0.30.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。CachedMultiHeadAttention.call 在 keras-hub 0.30.0 明列了 return_attention_scores，0.29.1 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.29.1 with 0.30.0

Compare the signature of `keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call` in 0.29.1 and 0.30.0. Start with the arguments your application passes by name.

- New named parameters · `return_attention_scores`

## Inspect both wheels

The comparison uses `keras_hub-0.29.1-py3-none-any.whl` and `keras_hub-0.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.29.1-py3-none-any.whl" "keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call"
python inspect_ai_wheel.py "keras_hub-0.30.0-py3-none-any.whl" "keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call"
```

[PyPI · 0.29.1 · 2026-06-02](https://pypi.org/project/keras-hub/0.29.1/#files) · [PyPI · 0.30.0 · 2026-07-24](https://pypi.org/project/keras-hub/0.30.0/#files)

## A regression check for your project

Take a working 0.29.1 call to `call` and repeat it on 0.30.0 with the same arguments. Then pass `return_attention_scores` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.30.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`keras_hub.src.layers.modeling.cached_multi_head_attention.CachedMultiHeadAttention.call` gained `return_attention_scores` with a default in 0.30.0. I would first replay the call used in 0.29.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `call` use when you omit `return_attention_scores` in 0.30.0? Which observable result would you compare with 0.29.1?

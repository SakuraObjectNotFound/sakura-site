---
title: "keras-hub 0.33.0 · Gemma4TextDecoderBlock.call adds the named parameter attention_mask"
description: "Pairing old code with new docs? Circle this name. keras-hub 0.33.0 adds attention_mask to the named parameters of Gemma4TextDecoderBlock.call compared with 0.32.0."
pubDate: 2026-11-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-03", "source": "https://pypi.org/project/keras-hub/0.33.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。keras-hub 0.32.0 → 0.33.0，Gemma4TextDecoderBlock.call 新增显式参数 attention_mask。"
updatedDate: 2026-12-12
---

## Comparing 0.32.0 with 0.33.0

Compare the signature of `keras_hub.src.models.gemma4.gemma4_decoder_block.Gemma4TextDecoderBlock.call` in 0.32.0 and 0.33.0. Start with the arguments your application passes by name.

- New named parameters · `attention_mask`

## Inspect both wheels

The comparison uses `keras_hub-0.32.0-py3-none-any.whl` and `keras_hub-0.33.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.32.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_decoder_block.Gemma4TextDecoderBlock.call"
python inspect_ai_wheel.py "keras_hub-0.33.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_decoder_block.Gemma4TextDecoderBlock.call"
```

[PyPI · 0.32.0 · 2026-09-18](https://pypi.org/project/keras-hub/0.32.0/#files) · [PyPI · 0.33.0 · 2026-11-03](https://pypi.org/project/keras-hub/0.33.0/#files)

## A regression check for your project

Take a working 0.32.0 call to `call` and repeat it on 0.33.0 with the same arguments. Then pass `attention_mask` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.33.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

`keras_hub.src.models.gemma4.gemma4_decoder_block.Gemma4TextDecoderBlock.call` gained `attention_mask` with a default in 0.33.0. I would first replay the call used in 0.32.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `call` use when you omit `attention_mask` in 0.33.0? Which observable result would you compare with 0.32.0?

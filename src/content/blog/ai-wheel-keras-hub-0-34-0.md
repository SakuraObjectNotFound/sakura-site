---
title: "keras-hub 0.34.0 · byte_pair_tokenizer.split_strings_for_bpe adds the named parameter split_pattern_1"
description: "Take a before-and-after photo of the parameter list. This name stands out. byte_pair_tokenizer.split_strings_for_bpe names split_pattern_1 explicitly in keras-hub 0.34.0. The 0.33.0 signature leaves it off the list."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/keras-hub/0.34.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。byte_pair_tokenizer.split_strings_for_bpe 在 keras-hub 0.34.0 明列了 split_pattern_1，0.33.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 0.33.0 with 0.34.0

Compare the signature of `keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe` in 0.33.0 and 0.34.0. Start with the arguments your application passes by name.

- New named parameters · `split_pattern_1`

## Inspect both wheels

The comparison uses `keras_hub-0.33.0-py3-none-any.whl` and `keras_hub-0.34.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.33.0-py3-none-any.whl" "keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe"
python inspect_ai_wheel.py "keras_hub-0.34.0-py3-none-any.whl" "keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe"
```

[PyPI · 0.33.0 · 2026-11-03](https://pypi.org/project/keras-hub/0.33.0/#files) · [PyPI · 0.34.0 · 2026-12-04](https://pypi.org/project/keras-hub/0.34.0/#files)

## A regression check for your project

Take a working 0.33.0 call to `split_strings_for_bpe` and repeat it on 0.34.0 with the same arguments. Then pass `split_pattern_1` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.34.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe` gained `split_pattern_1` with a default in 0.34.0. I would first replay the call used in 0.33.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `split_strings_for_bpe` use when you omit `split_pattern_1` in 0.34.0? Which observable result would you compare with 0.33.0?

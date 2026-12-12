---
title: "keras-hub 0.34.0 · byte_pair_tokenizer.split_strings_for_bpe adds the named parameter split_pattern_1"
description: "Comparing the 0.33.0 and 0.34.0 Python distributions reveals a change to byte_pair_tokenizer.split_strings_for_bpe. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/keras-hub/0.34.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras-hub 的 0.33.0 和 0.34.0 两份 Python 发行文件，byte_pair_tokenizer.split_strings_for_bpe 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.33.0 with 0.34.0

Compare the signature of `keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe` in 0.33.0 and 0.34.0. Start with the arguments your application passes by name.

- New named parameters · `split_pattern_1`

## Inspect both wheels

The comparison uses `keras_hub-0.33.0-py3-none-any.whl` and `keras_hub-0.34.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras_hub-0.33.0-py3-none-any.whl" "keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe"
python inspect_ai_wheel.py "keras_hub-0.34.0-py3-none-any.whl" "keras_hub.src.tokenizers.byte_pair_tokenizer.split_strings_for_bpe"
```

[PyPI · 0.33.0 · 2026-11-03](https://pypi.org/project/keras-hub/0.33.0/#files) · [PyPI · 0.34.0 · 2026-12-04](https://pypi.org/project/keras-hub/0.34.0/#files)

## A regression check for your project

Take a working 0.33.0 call to `split_strings_for_bpe` and repeat it on 0.34.0 with the same arguments. Then pass `split_pattern_1` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.34.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `split_pattern_1` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `split_strings_for_bpe` use when you omit `split_pattern_1` in 0.34.0? Which observable result would you compare with 0.33.0?

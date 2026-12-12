---
title: "keras 3.16.0 · rnn.cudnn_ok adds the named parameter activation"
description: "Comparing the 3.12.4 and 3.16.0 Python distributions reveals a change to rnn.cudnn_ok. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/keras/3.16.0/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras 的 3.12.4 和 3.16.0 两份 Python 发行文件，rnn.cudnn_ok 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.12.4 with 3.16.0

Compare the signature of `keras.src.backend.jax.rnn.cudnn_ok` in 3.12.4 and 3.16.0. Start with the arguments your application passes by name.

- New named parameters · `activation`, `recurrent_activation`, `unroll`, `use_bias`
- New names without a default · `activation`, `recurrent_activation`, `unroll`

## Inspect both wheels

The comparison uses `keras-3.12.4-py3-none-any.whl` and `keras-3.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras-3.12.4-py3-none-any.whl" "keras.src.backend.jax.rnn.cudnn_ok"
python inspect_ai_wheel.py "keras-3.16.0-py3-none-any.whl" "keras.src.backend.jax.rnn.cudnn_ok"
```

[PyPI · 3.12.4 · 2026-07-29](https://pypi.org/project/keras/3.12.4/#files) · [PyPI · 3.16.0 · 2026-12-03](https://pypi.org/project/keras/3.16.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `activation` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `activation`? What should happen if it reaches `cudnn_ok` without that value?

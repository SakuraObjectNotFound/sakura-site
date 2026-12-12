---
title: "keras 3.15.0 · rnn.gru adds the named parameter inputs"
description: "Comparing the 3.12.2 and 3.15.0 Python distributions reveals a change to rnn.gru. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-24", "source": "https://pypi.org/project/keras/3.15.0/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras 的 3.12.2 和 3.15.0 两份 Python 发行文件，rnn.gru 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.12.2 with 3.15.0

Compare the signature of `keras.src.backend.jax.rnn.gru` in 3.12.2 and 3.15.0. Start with the arguments your application passes by name.

- New named parameters · `inputs`, `initial_state`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`, `return_sequences`, `go_backwards`, `unroll`, `reset_after`
- New names without a default · `inputs`, `initial_state`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`

## Inspect both wheels

The comparison uses `keras-3.12.2-py3-none-any.whl` and `keras-3.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras-3.12.2-py3-none-any.whl" "keras.src.backend.jax.rnn.gru"
python inspect_ai_wheel.py "keras-3.15.0-py3-none-any.whl" "keras.src.backend.jax.rnn.gru"
```

[PyPI · 3.12.2 · 2026-05-07](https://pypi.org/project/keras/3.12.2/#files) · [PyPI · 3.15.0 · 2026-06-24](https://pypi.org/project/keras/3.15.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `inputs` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `inputs`? What should happen if it reaches `gru` without that value?

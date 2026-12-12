---
title: "keras 3.14.0 · rnn.lstm adds the named parameter inputs"
description: "Comparing the 3.12.1 and 3.14.0 Python distributions reveals a change to rnn.lstm. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-03", "source": "https://pypi.org/project/keras/3.14.0/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras 的 3.12.1 和 3.14.0 两份 Python 发行文件，rnn.lstm 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.12.1 with 3.14.0

Compare the signature of `keras.src.backend.jax.rnn.lstm` in 3.12.1 and 3.14.0. Start with the arguments your application passes by name.

- New named parameters · `inputs`, `initial_state_h`, `initial_state_c`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`, `return_sequences`, `go_backwards`, `unroll`
- New names without a default · `inputs`, `initial_state_h`, `initial_state_c`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`

## Inspect both wheels

The comparison uses `keras-3.12.1-py3-none-any.whl` and `keras-3.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras-3.12.1-py3-none-any.whl" "keras.src.backend.jax.rnn.lstm"
python inspect_ai_wheel.py "keras-3.14.0-py3-none-any.whl" "keras.src.backend.jax.rnn.lstm"
```

[PyPI · 3.12.1 · 2026-01-30](https://pypi.org/project/keras/3.12.1/#files) · [PyPI · 3.14.0 · 2026-04-03](https://pypi.org/project/keras/3.14.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `inputs` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `inputs`? What should happen if it reaches `lstm` without that value?

---
title: "keras 3.16.0 · rnn.cudnn_ok adds the named parameter activation"
description: "Wrote your own list of allowed arguments? Time to dust it off. Compare rnn.cudnn_ok in keras 3.12.4 and 3.16.0. The newer signature names activation explicitly."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://pypi.org/project/keras/3.16.0/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。从 keras 3.12.4 升到 3.16.0，activation 出现在 rnn.cudnn_ok 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 3.12.4 with 3.16.0

Compare the signature of `keras.src.backend.jax.rnn.cudnn_ok` in 3.12.4 and 3.16.0. Start with the arguments your application passes by name.

- New named parameters · `activation`, `recurrent_activation`, `unroll`, `use_bias`
- New names without a default · `activation`, `recurrent_activation`, `unroll`

## Inspect both wheels

The comparison uses `keras-3.12.4-py3-none-any.whl` and `keras-3.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras-3.12.4-py3-none-any.whl" "keras.src.backend.jax.rnn.cudnn_ok"
python inspect_ai_wheel.py "keras-3.16.0-py3-none-any.whl" "keras.src.backend.jax.rnn.cudnn_ok"
```

[PyPI · 3.12.4 · 2026-07-29](https://pypi.org/project/keras/3.12.4/#files) · [PyPI · 3.16.0 · 2026-12-03](https://pypi.org/project/keras/3.16.0/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would keep one call to `keras.src.backend.jax.rnn.cudnn_ok` that omits `activation`. The 3.12.4 signature did not require it, but 3.16.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `keras.src.backend.jax.rnn.cudnn_ok`? What test would tell you whether it still controls `activation` after the move from 3.12.4 to 3.16.0?

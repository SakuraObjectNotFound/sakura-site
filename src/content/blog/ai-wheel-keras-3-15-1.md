---
title: "keras 3.15.1 · rnn.gru adds the named parameter inputs"
description: "Give that old call a checkup against the new parameter list. Compare rnn.gru in keras 3.12.3 and 3.15.1. The newer signature names inputs explicitly."
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/keras/3.15.1/#files", "publisher": "keras · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。从 keras 3.12.3 升到 3.15.1，inputs 出现在 rnn.gru 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 3.12.3 with 3.15.1

Compare the signature of `keras.src.backend.torch.rnn.gru` in 3.12.3 and 3.15.1. Start with the arguments your application passes by name.

- New named parameters · `inputs`, `initial_state`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`, `return_sequences`, `go_backwards`, `unroll`, `reset_after`
- New names without a default · `inputs`, `initial_state`, `mask`, `kernel`, `recurrent_kernel`, `bias`, `activation`, `recurrent_activation`

## Inspect both wheels

The comparison uses `keras-3.12.3-py3-none-any.whl` and `keras-3.15.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras-3.12.3-py3-none-any.whl" "keras.src.backend.torch.rnn.gru"
python inspect_ai_wheel.py "keras-3.15.1-py3-none-any.whl" "keras.src.backend.torch.rnn.gru"
```

[PyPI · 3.12.3 · 2026-06-26](https://pypi.org/project/keras/3.12.3/#files) · [PyPI · 3.15.1 · 2026-07-29](https://pypi.org/project/keras/3.15.1/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

I would keep one call to `keras.src.backend.torch.rnn.gru` that omits `inputs`. The 3.12.3 signature did not require it, but 3.15.1 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `keras.src.backend.torch.rnn.gru`? What test would tell you whether it still controls `inputs` after the move from 3.12.3 to 3.15.1?

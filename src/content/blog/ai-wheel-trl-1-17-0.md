---
title: "trl 1.17.0 · ChunkedLogProbFunction.backward adds the named parameter _grad_sq"
description: "Comparing the 1.16.0 and 1.17.0 Python distributions reveals a change to ChunkedLogProbFunction.backward. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/trl/1.17.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.16.0 和 1.17.0 两份 Python 发行文件，ChunkedLogProbFunction.backward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.16.0 with 1.17.0

Compare the signature of `trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward` in 1.16.0 and 1.17.0. Start with the arguments your application passes by name.

- New named parameters · `_grad_sq`, `_grad_mean`, `_grad_top1`, `grad_score`
- New names without a default · `_grad_sq`, `_grad_mean`, `_grad_top1`, `grad_score`

## Inspect both wheels

The comparison uses `trl-1.16.0-py3-none-any.whl` and `trl-1.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-1.16.0-py3-none-any.whl" "trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward"
python inspect_ai_wheel.py "trl-1.17.0-py3-none-any.whl" "trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward"
```

[PyPI · 1.16.0 · 2026-10-15](https://pypi.org/project/trl/1.16.0/#files) · [PyPI · 1.17.0 · 2026-10-29](https://pypi.org/project/trl/1.17.0/#files)

## A regression check for your project

Find a call to `backward` in your tests that worked with 1.16.0. Bind its arguments against the 1.17.0 signature. Record where `_grad_sq` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would keep one call to `trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward` that omits `_grad_sq`. The 1.16.0 signature did not require it, but 1.17.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward`? What test would tell you whether it still controls `_grad_sq` after the move from 1.16.0 to 1.17.0?

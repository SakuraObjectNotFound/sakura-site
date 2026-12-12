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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.16.0-py3-none-any.whl" "trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward"
python inspect_ai_wheel.py "trl-1.17.0-py3-none-any.whl" "trl.kernels.chunked_logprob.ChunkedLogProbFunction.backward"
```

[PyPI · 1.16.0 · 2026-10-15](https://pypi.org/project/trl/1.16.0/#files) · [PyPI · 1.17.0 · 2026-10-29](https://pypi.org/project/trl/1.17.0/#files)

## A regression check for your project

Find a call to `backward` in your tests that worked with 1.16.0. Bind its arguments against the 1.17.0 signature. Record where `_grad_sq` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `_grad_sq` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `_grad_sq`? What should happen if it reaches `backward` without that value?

---
title: "accelerate 1.16.0 · estimate.estimate_training_usage drops the named parameter msamp_config"
description: "Comparing the 1.15.0 and 1.16.0 Python distributions reveals a change to estimate.estimate_training_usage. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-16", "source": "https://pypi.org/project/accelerate/1.16.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 accelerate 的 1.15.0 和 1.16.0 两份 Python 发行文件，estimate.estimate_training_usage 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.15.0 with 1.16.0

Compare the signature of `accelerate.commands.estimate.estimate_training_usage` in 1.15.0 and 1.16.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `msamp_config`

## Inspect both wheels

The comparison uses `accelerate-1.15.0-py3-none-any.whl` and `accelerate-1.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "accelerate-1.15.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
python inspect_ai_wheel.py "accelerate-1.16.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
```

[PyPI · 1.15.0 · 2026-09-09](https://pypi.org/project/accelerate/1.15.0/#files) · [PyPI · 1.16.0 · 2026-11-16](https://pypi.org/project/accelerate/1.16.0/#files)

## A regression check for your project

Search your call sites for `msamp_config`. Trace one value through the wrapper down to `estimate_training_usage`. Test the call with the same input on 1.15.0 and 1.16.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `msamp_config` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `msamp_config` go when you replay a call to `estimate_training_usage` against 1.16.0? Check the wrapper as well as the function signature.

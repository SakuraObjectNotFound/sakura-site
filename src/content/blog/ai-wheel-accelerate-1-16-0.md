---
title: "accelerate 1.16.0 · estimate.estimate_training_usage drops the named parameter msamp_config"
description: "A familiar face left the list. Do old calls still ask for it? From accelerate 1.15.0 to 1.16.0, estimate.estimate_training_usage drops msamp_config from its explicit parameter list."
pubDate: 2026-11-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-16", "source": "https://pypi.org/project/accelerate/1.16.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "形参表里少了个熟人，旧调用还在点它的名吗？accelerate 1.15.0 → 1.16.0，estimate.estimate_training_usage 不再显式列出 msamp_config。"
updatedDate: 2026-12-12
---

## Comparing 1.15.0 with 1.16.0

Compare the signature of `accelerate.commands.estimate.estimate_training_usage` in 1.15.0 and 1.16.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `msamp_config`

## Inspect both wheels

The comparison uses `accelerate-1.15.0-py3-none-any.whl` and `accelerate-1.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "accelerate-1.15.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
python inspect_ai_wheel.py "accelerate-1.16.0-py3-none-any.whl" "accelerate.commands.estimate.estimate_training_usage"
```

[PyPI · 1.15.0 · 2026-09-09](https://pypi.org/project/accelerate/1.15.0/#files) · [PyPI · 1.16.0 · 2026-11-16](https://pypi.org/project/accelerate/1.16.0/#files)

## A regression check for your project

Search your call sites for `msamp_config`. Trace one value through the wrapper down to `estimate_training_usage`. Test the call with the same input on 1.15.0 and 1.16.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

For `accelerate 1.16.0`, I would search configuration dictionaries for `msamp_config`. The signature of `accelerate.commands.estimate.estimate_training_usage` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `msamp_config` go when you replay a call to `estimate_training_usage` against 1.16.0? Check the wrapper as well as the function signature.

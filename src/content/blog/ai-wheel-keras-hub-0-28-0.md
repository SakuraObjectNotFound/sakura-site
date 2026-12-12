---
title: "keras-hub 0.28.0 · Gemma4MoEBlock.call adds the named parameter dispatch_weights"
description: "Comparing the 0.27.1 and 0.28.0 Python distributions reveals a change to Gemma4MoEBlock.call. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/keras-hub/0.28.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras-hub 的 0.27.1 和 0.28.0 两份 Python 发行文件，Gemma4MoEBlock.call 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.27.1 with 0.28.0

Compare the signature of `keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call` in 0.27.1 and 0.28.0. Start with the arguments your application passes by name.

- New named parameters · `dispatch_weights`
- New names without a default · `dispatch_weights`

## Inspect both wheels

The comparison uses `keras_hub-0.27.1-py3-none-any.whl` and `keras_hub-0.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras_hub-0.27.1-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call"
python inspect_ai_wheel.py "keras_hub-0.28.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call"
```

[PyPI · 0.27.1 · 2026-04-03](https://pypi.org/project/keras-hub/0.27.1/#files) · [PyPI · 0.28.0 · 2026-04-16](https://pypi.org/project/keras-hub/0.28.0/#files)

## A regression check for your project

Find a call to `call` in your tests that worked with 0.27.1. Bind its arguments against the 0.28.0 signature. Record where `dispatch_weights` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `dispatch_weights` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `dispatch_weights`? What should happen if it reaches `call` without that value?

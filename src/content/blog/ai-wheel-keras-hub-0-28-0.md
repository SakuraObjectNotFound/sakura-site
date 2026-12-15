---
title: "keras-hub 0.28.0 · Gemma4MoEBlock.call adds the named parameter dispatch_weights"
description: "Is your wrapper still reading the old script? Compare Gemma4MoEBlock.call in keras-hub 0.27.1 and 0.28.0. The newer signature names dispatch_weights explicitly."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/keras-hub/0.28.0/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？从 keras-hub 0.27.1 升到 0.28.0，dispatch_weights 出现在 Gemma4MoEBlock.call 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.27.1 with 0.28.0

Compare the signature of `keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call` in 0.27.1 and 0.28.0. Start with the arguments your application passes by name.

- New named parameters · `dispatch_weights`
- New names without a default · `dispatch_weights`

## Inspect both wheels

The comparison uses `keras_hub-0.27.1-py3-none-any.whl` and `keras_hub-0.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.27.1-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call"
python inspect_ai_wheel.py "keras_hub-0.28.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call"
```

[PyPI · 0.27.1 · 2026-04-03](https://pypi.org/project/keras-hub/0.27.1/#files) · [PyPI · 0.28.0 · 2026-04-16](https://pypi.org/project/keras-hub/0.28.0/#files)

## A regression check for your project

Find a call to `call` in your tests that worked with 0.27.1. Bind its arguments against the 0.28.0 signature. Record where `dispatch_weights` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would keep one call to `keras_hub.src.models.gemma4.gemma4_moe.Gemma4MoEBlock.call` that omits `dispatch_weights`. The 0.27.1 signature did not require it, but 0.28.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `dispatch_weights`? What should happen if it reaches `call` without that value?

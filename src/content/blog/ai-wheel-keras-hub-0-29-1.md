---
title: "keras-hub 0.29.1 · Gemma4CausalLM.generate adds the named parameter assistant_model"
description: "Comparing the 0.29.0 and 0.29.1 Python distributions reveals a change to Gemma4CausalLM.generate. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/keras-hub/0.29.1/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 keras-hub 的 0.29.0 和 0.29.1 两份 Python 发行文件，Gemma4CausalLM.generate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.29.0 with 0.29.1

Compare the signature of `keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate` in 0.29.0 and 0.29.1. Start with the arguments your application passes by name.

- New named parameters · `assistant_model`

## Inspect both wheels

The comparison uses `keras_hub-0.29.0-py3-none-any.whl` and `keras_hub-0.29.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "keras_hub-0.29.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate"
python inspect_ai_wheel.py "keras_hub-0.29.1-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate"
```

[PyPI · 0.29.0 · 2026-05-05](https://pypi.org/project/keras-hub/0.29.0/#files) · [PyPI · 0.29.1 · 2026-06-02](https://pypi.org/project/keras-hub/0.29.1/#files)

## A regression check for your project

Take a working 0.29.0 call to `generate` and repeat it on 0.29.1 with the same arguments. Then pass `assistant_model` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.29.1.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `assistant_model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `generate` use when you omit `assistant_model` in 0.29.1? Which observable result would you compare with 0.29.0?

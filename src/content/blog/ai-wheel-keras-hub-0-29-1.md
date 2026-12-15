---
title: "keras-hub 0.29.1 · Gemma4CausalLM.generate adds the named parameter assistant_model"
description: "A new name in the signature. Check the small print before filling it in. Compare Gemma4CausalLM.generate in keras-hub 0.29.0 and 0.29.1. The newer signature names assistant_model explicitly."
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://pypi.org/project/keras-hub/0.29.1/#files", "publisher": "keras-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名多了位来客，先别急着给它填值。从 keras-hub 0.29.0 升到 0.29.1，assistant_model 出现在 Gemma4CausalLM.generate 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.29.0 with 0.29.1

Compare the signature of `keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate` in 0.29.0 and 0.29.1. Start with the arguments your application passes by name.

- New named parameters · `assistant_model`

## Inspect both wheels

The comparison uses `keras_hub-0.29.0-py3-none-any.whl` and `keras_hub-0.29.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "keras_hub-0.29.0-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate"
python inspect_ai_wheel.py "keras_hub-0.29.1-py3-none-any.whl" "keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate"
```

[PyPI · 0.29.0 · 2026-05-05](https://pypi.org/project/keras-hub/0.29.0/#files) · [PyPI · 0.29.1 · 2026-06-02](https://pypi.org/project/keras-hub/0.29.1/#files)

## A regression check for your project

Take a working 0.29.0 call to `generate` and repeat it on 0.29.1 with the same arguments. Then pass `assistant_model` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.29.1.

[This month in AI](/ai/month/2026-06/)

## Reflections

`keras_hub.src.models.gemma4.gemma4_causal_lm.Gemma4CausalLM.generate` gained `assistant_model` with a default in 0.29.1. I would first replay the call used in 0.29.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `generate` use when you omit `assistant_model` in 0.29.1? Which observable result would you compare with 0.29.0?

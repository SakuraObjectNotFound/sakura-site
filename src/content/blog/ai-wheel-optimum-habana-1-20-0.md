---
title: "optimum-habana 1.20.0 · GaudiMllamaVisionEncoder.forward drops the named parameter output_attentions"
description: "A familiar face left the list. Do old calls still ask for it? From optimum-habana 1.19.1 to 1.20.0, GaudiMllamaVisionEncoder.forward drops output_attentions from its explicit parameter list."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/optimum-habana/1.20.0/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "形参表里少了个熟人，旧调用还在点它的名吗？optimum-habana 1.19.1 → 1.20.0，GaudiMllamaVisionEncoder.forward 不再显式列出 output_attentions。"
updatedDate: 2026-12-12
---

## Comparing 1.19.1 with 1.20.0

Compare the signature of `optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward` in 1.19.1 and 1.20.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `output_attentions`, `output_hidden_states`, `return_dict`

## Inspect both wheels

The comparison uses `optimum_habana-1.19.1-py3-none-any.whl` and `optimum_habana-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "optimum_habana-1.19.1-py3-none-any.whl" "optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward"
python inspect_ai_wheel.py "optimum_habana-1.20.0-py3-none-any.whl" "optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward"
```

[PyPI · 1.19.1 · 2025-10-21](https://pypi.org/project/optimum-habana/1.19.1/#files) · [PyPI · 1.20.0 · 2026-01-14](https://pypi.org/project/optimum-habana/1.20.0/#files)

## A regression check for your project

Search your call sites for `output_attentions`. Trace one value through the wrapper down to `forward`. Test the call with the same input on 1.19.1 and 1.20.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

For `optimum-habana 1.20.0`, I would search configuration dictionaries for `output_attentions`. The signature of `optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward`? What test would tell you whether it still controls `output_attentions` after the move from 1.19.1 to 1.20.0?

---
title: "optimum-habana 1.20.0 · GaudiMllamaVisionEncoder.forward drops the named parameter output_attentions"
description: "Comparing the 1.19.1 and 1.20.0 Python distributions reveals a change to GaudiMllamaVisionEncoder.forward. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/optimum-habana/1.20.0/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-habana 的 1.19.1 和 1.20.0 两份 Python 发行文件，GaudiMllamaVisionEncoder.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.19.1 with 1.20.0

Compare the signature of `optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward` in 1.19.1 and 1.20.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `output_attentions`, `output_hidden_states`, `return_dict`

## Inspect both wheels

The comparison uses `optimum_habana-1.19.1-py3-none-any.whl` and `optimum_habana-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_habana-1.19.1-py3-none-any.whl" "optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward"
python inspect_ai_wheel.py "optimum_habana-1.20.0-py3-none-any.whl" "optimum.habana.transformers.models.mllama.modeling_mllama.GaudiMllamaVisionEncoder.forward"
```

[PyPI · 1.19.1 · 2025-10-21](https://pypi.org/project/optimum-habana/1.19.1/#files) · [PyPI · 1.20.0 · 2026-01-14](https://pypi.org/project/optimum-habana/1.20.0/#files)

## A regression check for your project

Search your call sites for `output_attentions`. Trace one value through the wrapper down to `forward`. Test the call with the same input on 1.19.1 and 1.20.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `output_attentions` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `output_attentions` go when you replay a call to `forward` against 1.20.0? Check the wrapper as well as the function signature.

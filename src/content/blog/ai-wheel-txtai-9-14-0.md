---
title: "txtai 9.14.0 · GGMLTensors.loadtensors adds the named parameter gguf"
description: "Start this round of spot the difference inside the parentheses. Compare GGMLTensors.loadtensors in txtai 9.13.0 and 9.14.0. The newer signature names gguf explicitly."
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/txtai/9.14.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "这次找不同，从括号里开始。从 txtai 9.13.0 升到 9.14.0，gguf 出现在 GGMLTensors.loadtensors 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 9.13.0 with 9.14.0

Compare the signature of `txtai.ann.dense.ggml.GGMLTensors.loadtensors` in 9.13.0 and 9.14.0. Start with the arguments your application passes by name.

- New named parameters · `gguf`
- New names without a default · `gguf`

## Inspect both wheels

The comparison uses `txtai-9.13.0-py3-none-any.whl` and `txtai-9.14.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "txtai-9.13.0-py3-none-any.whl" "txtai.ann.dense.ggml.GGMLTensors.loadtensors"
python inspect_ai_wheel.py "txtai-9.14.0-py3-none-any.whl" "txtai.ann.dense.ggml.GGMLTensors.loadtensors"
```

[PyPI · 9.13.0 · 2026-08-27](https://pypi.org/project/txtai/9.13.0/#files) · [PyPI · 9.14.0 · 2026-10-06](https://pypi.org/project/txtai/9.14.0/#files)

## A regression check for your project

Find a call to `loadtensors` in your tests that worked with 9.13.0. Bind its arguments against the 9.14.0 signature. Record where `gguf` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would keep one call to `txtai.ann.dense.ggml.GGMLTensors.loadtensors` that omits `gguf`. The 9.13.0 signature did not require it, but 9.14.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `gguf`? What should happen if it reaches `loadtensors` without that value?

---
title: "torchao 0.18.0 · api.gptq_quantize adds the named parameter W_t"
description: "Comparing the 0.17.0 and 0.18.0 Python distributions reveals a change to api.gptq_quantize. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-03", "source": "https://pypi.org/project/torchao/0.18.0/#files", "publisher": "torchao · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchao 的 0.17.0 和 0.18.0 两份 Python 发行文件，api.gptq_quantize 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.17.0 with 0.18.0

Compare the signature of `torchao.prototype.gptq.api.gptq_quantize` in 0.17.0 and 0.18.0. Start with the arguments your application passes by name.

- New named parameters · `W_t`
- Names found only in the earlier definition · `W`
- New names without a default · `W_t`
- Names formerly required in the definition · `W`

## Inspect both wheels

The comparison uses `torchao-0.17.0-py3-none-any.whl` and `torchao-0.18.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "torchao-0.17.0-py3-none-any.whl" "torchao.prototype.gptq.api.gptq_quantize"
python inspect_ai_wheel.py "torchao-0.18.0-py3-none-any.whl" "torchao.prototype.gptq.api.gptq_quantize"
```

[PyPI · 0.17.0 · 2026-03-30](https://pypi.org/project/torchao/0.17.0/#files) · [PyPI · 0.18.0 · 2026-08-03](https://pypi.org/project/torchao/0.18.0/#files)

## A regression check for your project

Find a call to `gptq_quantize` in your tests that worked with 0.17.0. Bind its arguments against the 0.18.0 signature. Record where `W_t` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `W_t` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `W_t`? What should happen if it reaches `gptq_quantize` without that value?

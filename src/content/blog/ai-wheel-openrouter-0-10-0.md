---
title: "openrouter 0.10.0 · Models.list adds the named parameter q"
description: "Comparing the 0.9.2 and 0.10.0 Python distributions reveals a change to Models.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/openrouter/0.10.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openrouter 的 0.9.2 和 0.10.0 两份 Python 发行文件，Models.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.9.2 with 0.10.0

Compare the signature of `openrouter.models_.Models.list` in 0.9.2 and 0.10.0. Start with the arguments your application passes by name.

- New named parameters · `q`, `input_modalities`, `context`, `min_price`, `max_price`, `arch`, `model_authors`, `providers`, `distillable`, `zdr`, `region`

## Inspect both wheels

The comparison uses `openrouter-0.9.2-py3-none-any.whl` and `openrouter-0.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-0.9.2-py3-none-any.whl" "openrouter.models_.Models.list"
python inspect_ai_wheel.py "openrouter-0.10.0-py3-none-any.whl" "openrouter.models_.Models.list"
```

[PyPI · 0.9.2 · 2026-06-11](https://pypi.org/project/openrouter/0.9.2/#files) · [PyPI · 0.10.0 · 2026-06-17](https://pypi.org/project/openrouter/0.10.0/#files)

## A regression check for your project

Take a working 0.9.2 call to `list` and repeat it on 0.10.0 with the same arguments. Then pass `q` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.10.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`openrouter.models_.Models.list` gained `q` with a default in 0.10.0. I would first replay the call used in 0.9.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `openrouter.models_.Models.list`? What test would tell you whether it still controls `q` after the move from 0.9.2 to 0.10.0?

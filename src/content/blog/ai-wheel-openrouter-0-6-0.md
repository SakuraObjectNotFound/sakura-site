---
title: "openrouter 0.6.0 · Embeddings.list_models adds the named parameter http_referer"
description: "Comparing the 0.1.3 and 0.6.0 Python distributions reveals a change to Embeddings.list_models. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/openrouter/0.6.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openrouter 的 0.1.3 和 0.6.0 两份 Python 发行文件，Embeddings.list_models 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.1.3 with 0.6.0

Compare the signature of `openrouter.embeddings.Embeddings.list_models` in 0.1.3 and 0.6.0. Start with the arguments your application passes by name.

- New named parameters · `http_referer`, `x_title`

## Inspect both wheels

The comparison uses `openrouter-0.1.3-py3-none-any.whl` and `openrouter-0.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openrouter-0.1.3-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.6.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.1.3 · 2026-01-22](https://pypi.org/project/openrouter/0.1.3/#files) · [PyPI · 0.6.0 · 2026-02-06](https://pypi.org/project/openrouter/0.6.0/#files)

## A regression check for your project

Take a working 0.1.3 call to `list_models` and repeat it on 0.6.0 with the same arguments. Then pass `http_referer` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `http_referer` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `list_models` use when you omit `http_referer` in 0.6.0? Which observable result would you compare with 0.1.3?

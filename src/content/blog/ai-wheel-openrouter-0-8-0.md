---
title: "openrouter 0.8.0 · Embeddings.list_models adds the named parameter x_open_router_title"
description: "Comparing the 0.7.11 and 0.8.0 Python distributions reveals a change to Embeddings.list_models. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://pypi.org/project/openrouter/0.8.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 openrouter 的 0.7.11 和 0.8.0 两份 Python 发行文件，Embeddings.list_models 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.7.11 with 0.8.0

Compare the signature of `openrouter.embeddings.Embeddings.list_models` in 0.7.11 and 0.8.0. Start with the arguments your application passes by name.

- New named parameters · `x_open_router_title`, `x_open_router_categories`
- Names found only in the earlier definition · `x_title`

## Inspect both wheels

The comparison uses `openrouter-0.7.11-py3-none-any.whl` and `openrouter-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openrouter-0.7.11-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.7.11 · 2026-02-23](https://pypi.org/project/openrouter/0.7.11/#files) · [PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files)

## A regression check for your project

Search your call sites for `x_title`. Trace one value through the wrapper down to `list_models`. Test the call with the same input on 0.7.11 and 0.8.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `x_open_router_title` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `x_title` go when you replay a call to `list_models` against 0.8.0? Check the wrapper as well as the function signature.

---
title: "openrouter 0.8.0 · Embeddings.list_models adds the named parameter x_open_router_title"
description: "A new face on the parameter list. Can your wrapper pass it through? openrouter 0.8.0 adds x_open_router_title to the named parameters of Embeddings.list_models compared with 0.7.11."
pubDate: 2026-03-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://pypi.org/project/openrouter/0.8.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。openrouter 0.7.11 → 0.8.0，Embeddings.list_models 新增显式参数 x_open_router_title。"
updatedDate: 2026-12-12
---

## Comparing 0.7.11 with 0.8.0

Compare the signature of `openrouter.embeddings.Embeddings.list_models` in 0.7.11 and 0.8.0. Start with the arguments your application passes by name.

- New named parameters · `x_open_router_title`, `x_open_router_categories`
- Names found only in the earlier definition · `x_title`

## Inspect both wheels

The comparison uses `openrouter-0.7.11-py3-none-any.whl` and `openrouter-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-0.7.11-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.7.11 · 2026-02-23](https://pypi.org/project/openrouter/0.7.11/#files) · [PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files)

## A regression check for your project

Search your call sites for `x_title`. Trace one value through the wrapper down to `list_models`. Test the call with the same input on 0.7.11 and 0.8.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

For `openrouter 0.8.0`, I would search configuration dictionaries for `x_title`. The signature of `openrouter.embeddings.Embeddings.list_models` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `openrouter.embeddings.Embeddings.list_models`? What test would tell you whether it still controls `x_title` after the move from 0.7.11 to 0.8.0?

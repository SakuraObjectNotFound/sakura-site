---
title: "openrouter 0.6.0 · Embeddings.list_models adds the named parameter http_referer"
description: "Zoom past the package name and into the signature to spot this one. Compare Embeddings.list_models in openrouter 0.1.3 and 0.6.0. The newer signature names http_referer explicitly."
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/openrouter/0.6.0/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "只看包名看不出这点变化，放大到函数签名试试。从 openrouter 0.1.3 升到 0.6.0，http_referer 出现在 Embeddings.list_models 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 0.1.3 with 0.6.0

Compare the signature of `openrouter.embeddings.Embeddings.list_models` in 0.1.3 and 0.6.0. Start with the arguments your application passes by name.

- New named parameters · `http_referer`, `x_title`

## Inspect both wheels

The comparison uses `openrouter-0.1.3-py3-none-any.whl` and `openrouter-0.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openrouter-0.1.3-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
python inspect_ai_wheel.py "openrouter-0.6.0-py3-none-any.whl" "openrouter.embeddings.Embeddings.list_models"
```

[PyPI · 0.1.3 · 2026-01-22](https://pypi.org/project/openrouter/0.1.3/#files) · [PyPI · 0.6.0 · 2026-02-06](https://pypi.org/project/openrouter/0.6.0/#files)

## A regression check for your project

Take a working 0.1.3 call to `list_models` and repeat it on 0.6.0 with the same arguments. Then pass `http_referer` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.6.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`openrouter.embeddings.Embeddings.list_models` gained `http_referer` with a default in 0.6.0. I would first replay the call used in 0.1.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `openrouter.embeddings.Embeddings.list_models`? What test would tell you whether it still controls `http_referer` after the move from 0.1.3 to 0.6.0?

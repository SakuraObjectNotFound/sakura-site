---
title: "weaviate-client 4.20.0 · ConnectionAsync.connect adds the named parameter force"
description: "weaviate-client 4.20.0 adds force to the named parameters of ConnectionAsync.connect compared with 4.19.4. Wrote your own list of allowed arguments? Time to dust it off."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/weaviate-client/4.20.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "weaviate-client 4.19.4 → 4.20.0，ConnectionAsync.connect 新增显式参数 force。如果你手写过参数白名单，现在适合翻出来看看。"
updatedDate: 2026-12-12
---

## Comparing 4.19.4 with 4.20.0

Compare the signature of `weaviate.connect.v4.ConnectionAsync.connect` in 4.19.4 and 4.20.0. Start with the arguments your application passes by name.

- New named parameters · `force`

## Inspect both wheels

The comparison uses `weaviate_client-4.19.4-py3-none-any.whl` and `weaviate_client-4.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weaviate_client-4.19.4-py3-none-any.whl" "weaviate.connect.v4.ConnectionAsync.connect"
python inspect_ai_wheel.py "weaviate_client-4.20.0-py3-none-any.whl" "weaviate.connect.v4.ConnectionAsync.connect"
```

[PyPI · 4.19.4 · 2026-02-18](https://pypi.org/project/weaviate-client/4.19.4/#files) · [PyPI · 4.20.0 · 2026-02-24](https://pypi.org/project/weaviate-client/4.20.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`weaviate.connect.v4.ConnectionAsync.connect` gained `force` with a default in 4.20.0. I would first replay the call used in 4.19.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `connect` use when you omit `force` in 4.20.0? Which observable result would you compare with 4.19.4?

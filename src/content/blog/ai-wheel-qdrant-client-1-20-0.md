---
title: "qdrant-client 1.20.0 · QdrantClient.get_optimizations adds the named parameter with_"
description: "QdrantClient.get_optimizations names with_ explicitly in qdrant-client 1.20.0. The 1.19.1 signature leaves it off the list. Overlay both signatures and this name pops out."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/qdrant-client/1.20.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "QdrantClient.get_optimizations 在 qdrant-client 1.20.0 明列了 with_，1.19.1 的签名没列这一项。把两版签名叠在一起，这个名字就冒出来了。"
updatedDate: 2026-12-12
---

## Comparing 1.19.1 with 1.20.0

Compare the signature of `qdrant_client.qdrant_client.QdrantClient.get_optimizations` in 1.19.1 and 1.20.0. Start with the arguments your application passes by name.

- New named parameters · `with_`

## Inspect both wheels

The comparison uses `qdrant_client-1.19.1-py3-none-any.whl` and `qdrant_client-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
python inspect_ai_wheel.py "qdrant_client-1.20.0-py3-none-any.whl" "qdrant_client.qdrant_client.QdrantClient.get_optimizations"
```

[PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files) · [PyPI · 1.20.0 · 2026-10-22](https://pypi.org/project/qdrant-client/1.20.0/#files)

## A regression check for your project

Take a working 1.19.1 call to `get_optimizations` and repeat it on 1.20.0 with the same arguments. Then pass `with_` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.20.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`qdrant_client.qdrant_client.QdrantClient.get_optimizations` gained `with_` with a default in 1.20.0. I would first replay the call used in 1.19.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_optimizations` use when you omit `with_` in 1.20.0? Which observable result would you compare with 1.19.1?

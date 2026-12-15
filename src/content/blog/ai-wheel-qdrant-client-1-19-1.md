---
title: "qdrant-client 1.19.1 · sparse.copy_sparse_vector appears in the wheel"
description: "qdrant-client 1.19.1 defines sparse.copy_sparse_vector. The same path in 1.19.0 has no matching definition. Found the name. Now read the signatures on the guest book."
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/qdrant-client/1.19.1/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "qdrant-client 1.19.0 → 1.19.1，新版源码里找到了 sparse.copy_sparse_vector，旧包同一路径没有对应定义。名字找到了，接着看看签名里写了谁。"
updatedDate: 2026-12-12
---

## Comparing 1.19.0 with 1.19.1

The inspected source contains a definition for `qdrant_client.local.sparse.copy_sparse_vector` in 1.19.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `vector`

Parameters with no declared default include `vector`.

## Inspect both wheels

The comparison uses `qdrant_client-1.19.0-py3-none-any.whl` and `qdrant_client-1.19.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.0-py3-none-any.whl" "qdrant_client.local.sparse.copy_sparse_vector"
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.local.sparse.copy_sparse_vector"
```

[PyPI · 1.19.0 · 2026-08-04](https://pypi.org/project/qdrant-client/1.19.0/#files) · [PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `copy_sparse_vector`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

The 1.19.1 source contains a synchronous definition for `qdrant_client.local.sparse.copy_sparse_vector`. The scan found none at that path in 1.19.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.19.0 and 1.19.1, where should it check whether `copy_sparse_vector` is available?

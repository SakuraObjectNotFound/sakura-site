---
title: "qdrant-client 1.19.1 · sparse.copy_sparse_vector appears in the wheel"
description: "A comparison of qdrant-client 1.19.0 and 1.19.1 locates a change at sparse.copy_sparse_vector. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/qdrant-client/1.19.1/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 qdrant-client 1.19.0 与 1.19.1 的 Python 源文件，本次记录定位到 sparse.copy_sparse_vector。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.19.0 with 1.19.1

The inspected source contains a definition for `qdrant_client.local.sparse.copy_sparse_vector` in 1.19.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `vector`

Parameters with no declared default include `vector`.

## Inspect both wheels

The comparison uses `qdrant_client-1.19.0-py3-none-any.whl` and `qdrant_client-1.19.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.19.0-py3-none-any.whl" "qdrant_client.local.sparse.copy_sparse_vector"
python inspect_ai_wheel.py "qdrant_client-1.19.1-py3-none-any.whl" "qdrant_client.local.sparse.copy_sparse_vector"
```

[PyPI · 1.19.0 · 2026-08-04](https://pypi.org/project/qdrant-client/1.19.0/#files) · [PyPI · 1.19.1 · 2026-09-16](https://pypi.org/project/qdrant-client/1.19.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `copy_sparse_vector`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `copy_sparse_vector` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.19.0 and 1.19.1, where should it check whether `copy_sparse_vector` is available?

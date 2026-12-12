---
title: "qdrant-client 1.20.1 · persistence.load_point appears in the wheel"
description: "A comparison of qdrant-client 1.20.0 and 1.20.1 locates a change at persistence.load_point. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/qdrant-client/1.20.1/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 qdrant-client 1.20.0 与 1.20.1 的 Python 源文件，本次记录定位到 persistence.load_point。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.20.0 with 1.20.1

The inspected source contains a definition for `qdrant_client.local.persistence.load_point` in 1.20.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `value`

Parameters with no declared default include `value`.

## Inspect both wheels

The comparison uses `qdrant_client-1.20.0-py3-none-any.whl` and `qdrant_client-1.20.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "qdrant_client-1.20.0-py3-none-any.whl" "qdrant_client.local.persistence.load_point"
python inspect_ai_wheel.py "qdrant_client-1.20.1-py3-none-any.whl" "qdrant_client.local.persistence.load_point"
```

[PyPI · 1.20.0 · 2026-10-22](https://pypi.org/project/qdrant-client/1.20.0/#files) · [PyPI · 1.20.1 · 2026-12-11](https://pypi.org/project/qdrant-client/1.20.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `load_point`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

The 1.20.1 source contains a synchronous definition for `qdrant_client.local.persistence.load_point`. The scan found none at that path in 1.20.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.20.0 and 1.20.1, where should it check whether `load_point` is available?

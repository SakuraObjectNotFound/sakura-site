---
title: "weaviate-client 4.22.0 · Boost.blend appears in the wheel"
description: "Two roll calls at the same path. Only the new release answers. weaviate-client 4.22.0 defines Boost.blend. The same path in 4.21.3 has no matching definition."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/weaviate-client/4.22.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "同一路径两次点名，只有新版答了到。weaviate-client 4.21.3 → 4.22.0，新版源码里找到了 Boost.blend，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 4.21.3 with 4.22.0

The inspected source contains a definition for `weaviate.collections.classes.grpc.Boost.blend` in 4.22.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `boosts`, `weight`, `depth`

Parameters with no declared default include `boosts`.

## Inspect both wheels

The comparison uses `weaviate_client-4.21.3-py3-none-any.whl` and `weaviate_client-4.22.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "weaviate_client-4.21.3-py3-none-any.whl" "weaviate.collections.classes.grpc.Boost.blend"
python inspect_ai_wheel.py "weaviate_client-4.22.0-py3-none-any.whl" "weaviate.collections.classes.grpc.Boost.blend"
```

[PyPI · 4.21.3 · 2026-06-02](https://pypi.org/project/weaviate-client/4.21.3/#files) · [PyPI · 4.22.0 · 2026-06-18](https://pypi.org/project/weaviate-client/4.22.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

The 4.22.0 source contains a synchronous definition for `weaviate.collections.classes.grpc.Boost.blend`. The scan found none at that path in 4.21.3. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 4.21.3 and 4.22.0, where should it check whether `blend` is available?

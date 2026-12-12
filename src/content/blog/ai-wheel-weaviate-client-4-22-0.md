---
title: "weaviate-client 4.22.0 · Boost.blend appears in the wheel"
description: "A comparison of weaviate-client 4.21.3 and 4.22.0 locates a change at Boost.blend. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/weaviate-client/4.22.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "逐项比对 weaviate-client 4.21.3 与 4.22.0 的 Python 源文件，本次记录定位到 Boost.blend。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `weaviate.collections.classes.grpc.Boost.blend` in 4.22.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `boosts`, `weight`, `depth`

Parameters with no declared default include `boosts`.

## How to check the evidence

The comparison uses `weaviate_client-4.21.3-py3-none-any.whl` and `weaviate_client-4.22.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.21.3-py3-none-any.whl" "weaviate.collections.classes.grpc.Boost.blend"
python inspect_ai_wheel.py "weaviate_client-4.22.0-py3-none-any.whl" "weaviate.collections.classes.grpc.Boost.blend"
```

[PyPI · 4.21.3 · 2026-06-02](https://pypi.org/project/weaviate-client/4.21.3/#files) · [PyPI · 4.22.0 · 2026-06-18](https://pypi.org/project/weaviate-client/4.22.0/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `blend` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Boost.blend before release?

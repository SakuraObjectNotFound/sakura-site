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
---

## What changed in the distributions

The inspected source contains a definition for `qdrant_client.local.persistence.load_point` in 1.20.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `value`

Parameters with no declared default include `value`.

## How to check the evidence

The comparison uses `qdrant_client-1.20.0-py3-none-any.whl` and `qdrant_client-1.20.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.20.0-py3-none-any.whl" "qdrant_client.local.persistence.load_point"
python inspect_ai_wheel.py "qdrant_client-1.20.1-py3-none-any.whl" "qdrant_client.local.persistence.load_point"
```

[PyPI · 1.20.0 · 2026-10-22](https://pypi.org/project/qdrant-client/1.20.0/#files) · [PyPI · 1.20.1 · 2026-12-11](https://pypi.org/project/qdrant-client/1.20.1/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `load_point` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

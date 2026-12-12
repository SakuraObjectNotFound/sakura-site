---
title: "weaviate-client 4.25.0 · the Python installation requirement"
description: "Compare the weaviate-client manifests for 4.24.1 and 4.25.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-26", "source": "https://pypi.org/project/weaviate-client/4.25.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 weaviate-client 4.24.1 与 4.25.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for Requires-Python |
|---|---|
| 4.24.1 | `>=3.10` |
| 4.25.0 | `>=3.11` |

## How to check the evidence

The comparison uses `weaviate_client-4.24.1-py3-none-any.whl` and `weaviate_client-4.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.24.1-py3-none-any.whl"
python inspect_ai_wheel.py "weaviate_client-4.25.0-py3-none-any.whl"
```

[PyPI · 4.24.1 · 2026-10-26](https://pypi.org/project/weaviate-client/4.24.1/#files) · [PyPI · 4.25.0 · 2026-11-26](https://pypi.org/project/weaviate-client/4.25.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Requires-Python before release?

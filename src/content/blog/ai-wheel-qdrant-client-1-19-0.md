---
title: "qdrant-client 1.19.0 · QdrantFastembedMixin.get_embedding_size now requires model_name"
description: "Comparing the 1.18.0 and 1.19.0 Python distributions reveals a change to QdrantFastembedMixin.get_embedding_size. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/qdrant-client/1.19.0/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 qdrant-client 的 1.18.0 和 1.19.0 两份 Python 发行文件，QdrantFastembedMixin.get_embedding_size 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.18.0 with 1.19.0

Compare the signature of `qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size` in 1.18.0 and 1.19.0. Start with the arguments your application passes by name.

- New names without a default · `model_name`

## Inspect both wheels

The comparison uses `qdrant_client-1.18.0-py3-none-any.whl` and `qdrant_client-1.19.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.18.0-py3-none-any.whl" "qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size"
python inspect_ai_wheel.py "qdrant_client-1.19.0-py3-none-any.whl" "qdrant_client.qdrant_fastembed.QdrantFastembedMixin.get_embedding_size"
```

[PyPI · 1.18.0 · 2026-05-11](https://pypi.org/project/qdrant-client/1.18.0/#files) · [PyPI · 1.19.0 · 2026-08-04](https://pypi.org/project/qdrant-client/1.19.0/#files)

## A regression check for your project

Find a call to `get_embedding_size` in your tests that worked with 1.18.0. Bind its arguments against the 1.19.0 signature. Record where `model_name` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `model_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `model_name`? What should happen if it reaches `get_embedding_size` without that value?

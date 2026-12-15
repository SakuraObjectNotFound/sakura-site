---
title: "llama-index-vector-stores-qdrant 0.11.0 · the Python installation requirement"
description: "Ask both machines for a version number. Who gets an admission ticket? In llama-index-vector-stores-qdrant, Requires-Python went from “<4.0,>=3.10” in 0.10.4 to “<4.0,>=3.11” in 0.11.0."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/llama-index-vector-stores-qdrant/0.11.0/#files", "publisher": "llama-index-vector-stores-qdrant · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "电脑和服务器各报一个数，看看谁能拿到安装入场券。llama-index-vector-stores-qdrant 0.10.4 → 0.11.0，Requires-Python 的声明从「<4.0,>=3.10」变为「<4.0,>=3.11」。"
updatedDate: 2026-12-12
---

## Comparing 0.10.4 with 0.11.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.10.4 | `<4.0,>=3.10` |
| 0.11.0 | `<4.0,>=3.11` |

## Inspect both wheels

The comparison uses `llama_index_vector_stores_qdrant-0.10.4-py3-none-any.whl` and `llama_index_vector_stores_qdrant-0.11.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_vector_stores_qdrant-0.10.4-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_vector_stores_qdrant-0.11.0-py3-none-any.whl"
```

[PyPI · 0.10.4 · 2026-10-08](https://pypi.org/project/llama-index-vector-stores-qdrant/0.10.4/#files) · [PyPI · 0.11.0 · 2026-11-14](https://pypi.org/project/llama-index-vector-stores-qdrant/0.11.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `llama-index-vector-stores-qdrant 0.10.4` and falls outside the one in 0.11.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-vector-stores-qdrant 0.11.0` meet both `<4.0,>=3.10` and `<4.0,>=3.11`? Which constraint could block a rollback?

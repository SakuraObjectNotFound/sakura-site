---
title: "llama-index-vector-stores-qdrant 0.10.4 · the Python installation requirement"
description: "In llama-index-vector-stores-qdrant, Requires-Python went from “<3.14,>=3.10” in 0.10.3 to “<4.0,>=3.10” in 0.10.4. Your laptop says yes, CI shakes its head. Ask both interpreters for ID."
pubDate: 2026-10-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-08", "source": "https://pypi.org/project/llama-index-vector-stores-qdrant/0.10.4/#files", "publisher": "llama-index-vector-stores-qdrant · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "llama-index-vector-stores-qdrant 0.10.3 → 0.10.4，Requires-Python 的声明从「<3.14,>=3.10」变为「<4.0,>=3.10」。本地说能装，CI 摇摇头。先让两边的 Python 报个版本。"
updatedDate: 2026-12-12
---

## Comparing 0.10.3 with 0.10.4

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.10.3 | `<3.14,>=3.10` |
| 0.10.4 | `<4.0,>=3.10` |

## Inspect both wheels

The comparison uses `llama_index_vector_stores_qdrant-0.10.3-py3-none-any.whl` and `llama_index_vector_stores_qdrant-0.10.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_vector_stores_qdrant-0.10.3-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_vector_stores_qdrant-0.10.4-py3-none-any.whl"
```

[PyPI · 0.10.3 · 2026-08-13](https://pypi.org/project/llama-index-vector-stores-qdrant/0.10.3/#files) · [PyPI · 0.10.4 · 2026-10-08](https://pypi.org/project/llama-index-vector-stores-qdrant/0.10.4/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `Python 3.14.0` as a boundary case. It satisfies the specifier in `llama-index-vector-stores-qdrant 0.10.4` and falls outside the one in 0.10.3. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-vector-stores-qdrant 0.10.4` meet both `<3.14,>=3.10` and `<4.0,>=3.10`? Which constraint could block a rollback?

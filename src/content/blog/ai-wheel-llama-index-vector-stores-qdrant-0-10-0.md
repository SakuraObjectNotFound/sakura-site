---
title: "llama-index-vector-stores-qdrant 0.10.0 · the Python installation requirement"
description: "In llama-index-vector-stores-qdrant, Requires-Python went from “<3.14,>=3.9” in 0.9.2 to “<3.14,>=3.10” in 0.10.0. Read the fine print once more from inside the build image."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/llama-index-vector-stores-qdrant/0.10.0/#files", "publisher": "llama-index-vector-stores-qdrant · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "llama-index-vector-stores-qdrant 0.9.2 → 0.10.0，Requires-Python 的声明从「<3.14,>=3.9」变为「<3.14,>=3.10」。这个版本号值得在构建镜像里再念一遍。"
updatedDate: 2026-12-12
---

## Comparing 0.9.2 with 0.10.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.9.2 | `<3.14,>=3.9` |
| 0.10.0 | `<3.14,>=3.10` |

## Inspect both wheels

The comparison uses `llama_index_vector_stores_qdrant-0.9.2-py3-none-any.whl` and `llama_index_vector_stores_qdrant-0.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_vector_stores_qdrant-0.9.2-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_vector_stores_qdrant-0.10.0-py3-none-any.whl"
```

[PyPI · 0.9.2 · 2026-03-06](https://pypi.org/project/llama-index-vector-stores-qdrant/0.9.2/#files) · [PyPI · 0.10.0 · 2026-03-12](https://pypi.org/project/llama-index-vector-stores-qdrant/0.10.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `llama-index-vector-stores-qdrant 0.9.2` and falls outside the one in 0.10.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-vector-stores-qdrant 0.10.0` meet both `<3.14,>=3.9` and `<3.14,>=3.10`? Which constraint could block a rollback?

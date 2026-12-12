---
title: "llama-index-vector-stores-postgres 0.8.0 · the Python installation requirement"
description: "Compare the llama-index-vector-stores-postgres manifests for 0.7.3 and 0.8.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/llama-index-vector-stores-postgres/0.8.0/#files", "publisher": "llama-index-vector-stores-postgres · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 llama-index-vector-stores-postgres 0.7.3 与 0.8.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.7.3 with 0.8.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.7.3 | `<4.0,>=3.9` |
| 0.8.0 | `<4.0,>=3.10` |

## Inspect both wheels

The comparison uses `llama_index_vector_stores_postgres-0.7.3-py3-none-any.whl` and `llama_index_vector_stores_postgres-0.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_vector_stores_postgres-0.7.3-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_vector_stores_postgres-0.8.0-py3-none-any.whl"
```

[PyPI · 0.7.3 · 2026-01-22](https://pypi.org/project/llama-index-vector-stores-postgres/0.7.3/#files) · [PyPI · 0.8.0 · 2026-03-12](https://pypi.org/project/llama-index-vector-stores-postgres/0.8.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `llama-index-vector-stores-postgres 0.7.3` and falls outside the one in 0.8.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-vector-stores-postgres 0.8.0` meet both `<4.0,>=3.9` and `<4.0,>=3.10`? Which constraint could block a rollback?

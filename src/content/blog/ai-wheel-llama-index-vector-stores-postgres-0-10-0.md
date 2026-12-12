---
title: "llama-index-vector-stores-postgres 0.10.0 · the Python installation requirement"
description: "Compare the llama-index-vector-stores-postgres manifests for 0.9.0 and 0.10.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-14", "source": "https://pypi.org/project/llama-index-vector-stores-postgres/0.10.0/#files", "publisher": "llama-index-vector-stores-postgres · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 llama-index-vector-stores-postgres 0.9.0 与 0.10.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.9.0 with 0.10.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.9.0 | `<4.0,>=3.10` |
| 0.10.0 | `<4.0,>=3.11` |

## Inspect both wheels

The comparison uses `llama_index_vector_stores_postgres-0.9.0-py3-none-any.whl` and `llama_index_vector_stores_postgres-0.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_vector_stores_postgres-0.9.0-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_vector_stores_postgres-0.10.0-py3-none-any.whl"
```

[PyPI · 0.9.0 · 2026-08-31](https://pypi.org/project/llama-index-vector-stores-postgres/0.9.0/#files) · [PyPI · 0.10.0 · 2026-11-14](https://pypi.org/project/llama-index-vector-stores-postgres/0.10.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `llama-index-vector-stores-postgres 0.9.0` and falls outside the one in 0.10.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-vector-stores-postgres 0.10.0` meet both `<4.0,>=3.10` and `<4.0,>=3.11`? Which constraint could block a rollback?

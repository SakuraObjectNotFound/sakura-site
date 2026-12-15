---
title: "llama-index-retrievers-bm25 0.7.0 · the Python installation requirement"
description: "In llama-index-retrievers-bm25, Requires-Python went from “<4.0,>=3.9” in 0.6.5 to “<4.0,>=3.10” in 0.7.0. Before pip seats the package, it needs the interpreter’s date of birth."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/llama-index-retrievers-bm25/0.7.0/#files", "publisher": "llama-index-retrievers-bm25 · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "llama-index-retrievers-bm25 0.6.5 → 0.7.0，Requires-Python 的声明从「<4.0,>=3.9」变为「<4.0,>=3.10」。pip 还没请到包，先得问 Python 今年几岁。"
updatedDate: 2026-12-12
---

## Comparing 0.6.5 with 0.7.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.6.5 | `<4.0,>=3.9` |
| 0.7.0 | `<4.0,>=3.10` |

## Inspect both wheels

The comparison uses `llama_index_retrievers_bm25-0.6.5-py3-none-any.whl` and `llama_index_retrievers_bm25-0.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "llama_index_retrievers_bm25-0.6.5-py3-none-any.whl"
python inspect_ai_wheel.py "llama_index_retrievers_bm25-0.7.0-py3-none-any.whl"
```

[PyPI · 0.6.5 · 2025-09-09](https://pypi.org/project/llama-index-retrievers-bm25/0.6.5/#files) · [PyPI · 0.7.0 · 2026-03-12](https://pypi.org/project/llama-index-retrievers-bm25/0.7.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `llama-index-retrievers-bm25 0.6.5` and falls outside the one in 0.7.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `llama-index-retrievers-bm25 0.7.0` meet both `<4.0,>=3.9` and `<4.0,>=3.10`? Which constraint could block a rollback?

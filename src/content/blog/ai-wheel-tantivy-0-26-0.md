---
title: "tantivy 0.26.0 · the Python installation requirement"
description: "In tantivy, Requires-Python went from “>=3.9” in 0.25.1 to “>=3.10” in 0.26.0. Your laptop got in. Does the interpreter in the image make the height check?"
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/tantivy/0.26.0/#files", "publisher": "tantivy · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "tantivy 0.25.1 → 0.26.0，Requires-Python 的声明从「>=3.9」变为「>=3.10」。开发机装得欢，镜像里的 Python 也够得着门槛吗？"
updatedDate: 2026-12-12
---

## Comparing 0.25.1 with 0.26.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.25.1 | `>=3.9` |
| 0.26.0 | `>=3.10` |

## Inspect both wheels

The comparison uses `tantivy-0.25.1-cp313-cp313t-win_amd64.whl` and `tantivy-0.26.0-cp313-cp313t-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "tantivy-0.25.1-cp313-cp313t-win_amd64.whl"
python inspect_ai_wheel.py "tantivy-0.26.0-cp313-cp313t-win_amd64.whl"
```

[PyPI · 0.25.1 · 2025-12-02](https://pypi.org/project/tantivy/0.25.1/#files) · [PyPI · 0.26.0 · 2026-04-29](https://pypi.org/project/tantivy/0.26.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `tantivy 0.25.1` and falls outside the one in 0.26.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `tantivy 0.26.0` meet both `>=3.9` and `>=3.10`? Which constraint could block a rollback?

---
title: "tantivy 0.27.0 · the Python installation requirement"
description: "Remember to check the interpreter reading your upgrade list. In tantivy, Requires-Python went from “>=3.10” in 0.26.2 to “>=3.11” in 0.27.0."
pubDate: 2026-10-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-22", "source": "https://pypi.org/project/tantivy/0.27.0/#files", "publisher": "tantivy · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "升级清单上，别漏了那位负责念清单的解释器。tantivy 0.26.2 → 0.27.0，Requires-Python 的声明从「>=3.10」变为「>=3.11」。"
updatedDate: 2026-12-12
---

## Comparing 0.26.2 with 0.27.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.26.2 | `>=3.10` |
| 0.27.0 | `>=3.11` |

## Inspect both wheels

The comparison uses `tantivy-0.26.2-cp313-cp313-win_amd64.whl` and `tantivy-0.27.0-cp311-abi3-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "tantivy-0.26.2-cp313-cp313-win_amd64.whl"
python inspect_ai_wheel.py "tantivy-0.27.0-cp311-abi3-win_amd64.whl"
```

[PyPI · 0.26.2 · 2026-09-17](https://pypi.org/project/tantivy/0.26.2/#files) · [PyPI · 0.27.0 · 2026-10-22](https://pypi.org/project/tantivy/0.27.0/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `tantivy 0.26.2` and falls outside the one in 0.27.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `tantivy 0.27.0` meet both `>=3.10` and `>=3.11`? Which constraint could block a rollback?

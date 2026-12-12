---
title: "markitdown 0.1.8 · the Python installation requirement"
description: "Compare the markitdown manifests for 0.1.7 and 0.1.8 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://pypi.org/project/markitdown/0.1.8/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 markitdown 0.1.7 与 0.1.8 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.1.7 with 0.1.8

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.1.7 | `>=3.10` |
| 0.1.8 | `<3.15,>=3.10` |

## Inspect both wheels

The comparison uses `markitdown-0.1.7-py3-none-any.whl` and `markitdown-0.1.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "markitdown-0.1.7-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.8-py3-none-any.whl"
```

[PyPI · 0.1.7 · 2026-07-29](https://pypi.org/project/markitdown/0.1.7/#files) · [PyPI · 0.1.8 · 2026-09-21](https://pypi.org/project/markitdown/0.1.8/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `Python 3.15.0` as a boundary case. It satisfies the specifier in `markitdown 0.1.7` and falls outside the one in 0.1.8. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `markitdown 0.1.8` meet both `>=3.10` and `<3.15,>=3.10`? Which constraint could block a rollback?

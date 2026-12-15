---
title: "semantic-kernel 1.47.0 · the Python installation requirement"
description: "Remember to check the interpreter reading your upgrade list. In semantic-kernel, Requires-Python went from “>=3.10” in 1.46.0 to “>=3.11” in 1.47.0."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/semantic-kernel/1.47.0/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级清单上，别漏了那位负责念清单的解释器。semantic-kernel 1.46.0 → 1.47.0，Requires-Python 的声明从「>=3.10」变为「>=3.11」。"
updatedDate: 2026-12-12
---

## Comparing 1.46.0 with 1.47.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.46.0 | `>=3.10` |
| 1.47.0 | `>=3.11` |

## Inspect both wheels

The comparison uses `semantic_kernel-1.46.0-py3-none-any.whl` and `semantic_kernel-1.47.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.46.0-py3-none-any.whl"
python inspect_ai_wheel.py "semantic_kernel-1.47.0-py3-none-any.whl"
```

[PyPI · 1.46.0 · 2026-10-28](https://pypi.org/project/semantic-kernel/1.46.0/#files) · [PyPI · 1.47.0 · 2026-11-05](https://pypi.org/project/semantic-kernel/1.47.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `semantic-kernel 1.46.0` and falls outside the one in 1.47.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `semantic-kernel 1.47.0` meet both `>=3.10` and `>=3.11`? Which constraint could block a rollback?

---
title: "giskard 3.0.0 · the Python installation requirement"
description: "Before pip seats the package, it needs the interpreter’s date of birth. In giskard, Requires-Python went from “<3.13,>=3.9” in 2.19.2 to “>=3.12” in 3.0.0."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/giskard/3.0.0/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "pip 还没请到包，先得问 Python 今年几岁。giskard 2.19.2 → 3.0.0，Requires-Python 的声明从「<3.13,>=3.9」变为「>=3.12」。"
updatedDate: 2026-12-12
---

## Comparing 2.19.2 with 3.0.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 2.19.2 | `<3.13,>=3.9` |
| 3.0.0 | `>=3.12` |

## Inspect both wheels

The comparison uses `giskard-2.19.2-py3-none-any.whl` and `giskard-3.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "giskard-2.19.2-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-3.0.0-py3-none-any.whl"
```

[PyPI · 2.19.2 · 2026-07-06](https://pypi.org/project/giskard/2.19.2/#files) · [PyPI · 3.0.0 · 2026-08-26](https://pypi.org/project/giskard/3.0.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

Try `Python 3.9.0` as a boundary case. It satisfies the specifier in `giskard 2.19.2` and falls outside the one in 3.0.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `giskard 3.0.0` meet both `<3.13,>=3.9` and `>=3.12`? Which constraint could block a rollback?

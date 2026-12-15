---
title: "sktime 1.3.0 · the Python installation requirement"
description: "The wheel has arrived. Will it fit the axle? In sktime, Requires-Python went from “<3.15,>=3.10” in 1.2.0 to “<3.16,>=3.11” in 1.3.0."
pubDate: 2026-11-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-08", "source": "https://pypi.org/project/sktime/1.3.0/#files", "publisher": "sktime · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "轮子到了，先看看车轴配不配。sktime 1.2.0 → 1.3.0，Requires-Python 的声明从「<3.15,>=3.10」变为「<3.16,>=3.11」。"
updatedDate: 2026-12-12
---

## Comparing 1.2.0 with 1.3.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 1.2.0 | `<3.15,>=3.10` |
| 1.3.0 | `<3.16,>=3.11` |

## Inspect both wheels

The comparison uses `sktime-1.2.0-py3-none-any.whl` and `sktime-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sktime-1.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "sktime-1.3.0-py3-none-any.whl"
```

[PyPI · 1.2.0 · 2026-09-22](https://pypi.org/project/sktime/1.2.0/#files) · [PyPI · 1.3.0 · 2026-11-08](https://pypi.org/project/sktime/1.3.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `sktime 1.2.0` and falls outside the one in 1.3.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `sktime 1.3.0` meet both `<3.15,>=3.10` and `<3.16,>=3.11`? Which constraint could block a rollback?

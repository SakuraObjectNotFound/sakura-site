---
title: "giskard 3.0.1 · giskard-checks in the dependency manifest"
description: "Lay both ingredient labels flat and spot the substitution. In giskard, giskard-checks went from “<2,>=1.0.2” in 3.0.0 to “<2,>=1.0.5” in 3.0.1."
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/giskard/3.0.1/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "两张配料表摊开，找出那味变了的料。giskard 3.0.0 → 3.0.1，giskard-checks 的声明从「<2,>=1.0.2」变为「<2,>=1.0.5」。"
updatedDate: 2026-12-12
---

## Comparing 3.0.0 with 3.0.1

Find `giskard-checks` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.0.0 and 3.0.1. A dependency can also arrive through another package.

| Release | Declaration for giskard-checks |
|---|---|
| 3.0.0 | `<2,>=1.0.2` |
| 3.0.1 | `<2,>=1.0.5` |

## Inspect both wheels

The comparison uses `giskard-3.0.0-py3-none-any.whl` and `giskard-3.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "giskard-3.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-3.0.1-py3-none-any.whl"
```

[PyPI · 3.0.0 · 2026-08-26](https://pypi.org/project/giskard/3.0.0/#files) · [PyPI · 3.0.1 · 2026-10-02](https://pypi.org/project/giskard/3.0.1/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

Try `giskard-checks 1.0.2` as a boundary case. It satisfies the specifier in `giskard 3.0.0` and falls outside the one in 3.0.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `giskard-checks` used with `giskard 3.0.1` meet both `<2,>=1.0.2` and `<2,>=1.0.5`? Which constraint could block a rollback?

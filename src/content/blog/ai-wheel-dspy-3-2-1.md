---
title: "dspy 3.2.1 · litellm in the dependency manifest"
description: "An environment is a group photo. Direct dependencies are just the front row. In dspy, litellm went from “<=1.82.6,>=1.64.0” in 3.2.0 to “>=1.64.0” in 3.2.1."
pubDate: 2026-05-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-05", "source": "https://pypi.org/project/dspy/3.2.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "装好的环境像张合影，直接依赖只是前排。dspy 3.2.0 → 3.2.1，litellm 的声明从「<=1.82.6,>=1.64.0」变为「>=1.64.0」。"
updatedDate: 2026-12-12
---

## Comparing 3.2.0 with 3.2.1

Find `litellm` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.2.0 and 3.2.1. A dependency can also arrive through another package.

| Release | Declaration for litellm |
|---|---|
| 3.2.0 | `<=1.82.6,>=1.64.0` |
| 3.2.1 | `>=1.64.0` |

## Inspect both wheels

The comparison uses `dspy-3.2.0-py3-none-any.whl` and `dspy-3.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dspy-3.2.0-py3-none-any.whl"
python inspect_ai_wheel.py "dspy-3.2.1-py3-none-any.whl"
```

[PyPI · 3.2.0 · 2026-04-21](https://pypi.org/project/dspy/3.2.0/#files) · [PyPI · 3.2.1 · 2026-05-05](https://pypi.org/project/dspy/3.2.1/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `litellm 1.82.7` as a boundary case. It satisfies the specifier in `dspy 3.2.1` and falls outside the one in 3.2.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `litellm` used with `dspy 3.2.1` meet both `<=1.82.6,>=1.64.0` and `>=1.64.0`? Which constraint could block a rollback?

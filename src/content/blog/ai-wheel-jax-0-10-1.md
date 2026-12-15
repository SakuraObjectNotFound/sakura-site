---
title: "jax 0.10.1 · jaxlib in the dependency manifest"
description: "In jax, jaxlib went from “<=0.10.0,>=0.10.0” in 0.10.0 to “<=0.10.1,>=0.10.1” in 0.10.1. Check the shopping list before the installer starts swapping ingredients."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://pypi.org/project/jax/0.10.1/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "jax 0.10.0 → 0.10.1，jaxlib 的声明从「<=0.10.0,>=0.10.0」变为「<=0.10.1,>=0.10.1」。升级前对一遍采购单，免得安装时现场换菜。"
updatedDate: 2026-12-12
---

## Comparing 0.10.0 with 0.10.1

Find `jaxlib` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.10.0 and 0.10.1. A dependency can also arrive through another package.

| Release | Declaration for jaxlib |
|---|---|
| 0.10.0 | `<=0.10.0,>=0.10.0` |
| 0.10.1 | `<=0.10.1,>=0.10.1` |

## Inspect both wheels

The comparison uses `jax-0.10.0-py3-none-any.whl` and `jax-0.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "jax-0.10.0-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.10.1-py3-none-any.whl"
```

[PyPI · 0.10.0 · 2026-04-16](https://pypi.org/project/jax/0.10.0/#files) · [PyPI · 0.10.1 · 2026-05-20](https://pypi.org/project/jax/0.10.1/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `jaxlib 0.10.0` as a boundary case. It satisfies the specifier in `jax 0.10.0` and falls outside the one in 0.10.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `jaxlib` used with `jax 0.10.1` meet both `<=0.10.0,>=0.10.0` and `<=0.10.1,>=0.10.1`? Which constraint could block a rollback?

---
title: "jax 0.10.2 · jaxlib in the dependency manifest"
description: "In jax, jaxlib went from “<=0.10.1,>=0.10.1” in 0.10.1 to “<=0.10.2,>=0.10.1” in 0.10.2. A package has friends of friends. Direct requirements tell just one layer of the story."
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/jax/0.10.2/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "jax 0.10.1 → 0.10.2，jaxlib 的声明从「<=0.10.1,>=0.10.1」变为「<=0.10.2,>=0.10.1」。包管理器有自己的朋友圈，直接依赖只占一层。"
updatedDate: 2026-12-12
---

## Comparing 0.10.1 with 0.10.2

Find `jaxlib` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.10.1 and 0.10.2. A dependency can also arrive through another package.

| Release | Declaration for jaxlib |
|---|---|
| 0.10.1 | `<=0.10.1,>=0.10.1` |
| 0.10.2 | `<=0.10.2,>=0.10.1` |

## Inspect both wheels

The comparison uses `jax-0.10.1-py3-none-any.whl` and `jax-0.10.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "jax-0.10.1-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.10.2-py3-none-any.whl"
```

[PyPI · 0.10.1 · 2026-05-20](https://pypi.org/project/jax/0.10.1/#files) · [PyPI · 0.10.2 · 2026-06-17](https://pypi.org/project/jax/0.10.2/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `jaxlib 0.10.2` as a boundary case. It satisfies the specifier in `jax 0.10.2` and falls outside the one in 0.10.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `jaxlib` used with `jax 0.10.2` meet both `<=0.10.1,>=0.10.1` and `<=0.10.2,>=0.10.1`? Which constraint could block a rollback?

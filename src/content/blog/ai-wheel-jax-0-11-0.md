---
title: "jax 0.11.0 · the Python installation requirement"
description: "Read the fine print once more from inside the build image. In jax, Requires-Python went from “>=3.11” in 0.10.2 to “>=3.12” in 0.11.0."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/jax/0.11.0/#files", "publisher": "jax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这个版本号值得在构建镜像里再念一遍。jax 0.10.2 → 0.11.0，Requires-Python 的声明从「>=3.11」变为「>=3.12」。"
updatedDate: 2026-12-12
---

## Comparing 0.10.2 with 0.11.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.10.2 | `>=3.11` |
| 0.11.0 | `>=3.12` |

## Inspect both wheels

The comparison uses `jax-0.10.2-py3-none-any.whl` and `jax-0.11.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "jax-0.10.2-py3-none-any.whl"
python inspect_ai_wheel.py "jax-0.11.0-py3-none-any.whl"
```

[PyPI · 0.10.2 · 2026-06-17](https://pypi.org/project/jax/0.10.2/#files) · [PyPI · 0.11.0 · 2026-07-16](https://pypi.org/project/jax/0.11.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

Try `Python 3.11.0` as a boundary case. It satisfies the specifier in `jax 0.10.2` and falls outside the one in 0.11.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `jax 0.11.0` meet both `>=3.11` and `>=3.12`? Which constraint could block a rollback?

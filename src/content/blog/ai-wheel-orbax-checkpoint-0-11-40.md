---
title: "orbax-checkpoint 0.11.40 · the Python installation requirement"
description: "Ask both machines for a version number. Who gets an admission ticket? In orbax-checkpoint, Requires-Python went from “>=3.10” in 0.11.39 to “>=3.11” in 0.11.40."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://pypi.org/project/orbax-checkpoint/0.11.40/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "电脑和服务器各报一个数，看看谁能拿到安装入场券。orbax-checkpoint 0.11.39 → 0.11.40，Requires-Python 的声明从「>=3.10」变为「>=3.11」。"
updatedDate: 2026-12-12
---

## Comparing 0.11.39 with 0.11.40

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.11.39 | `>=3.10` |
| 0.11.40 | `>=3.11` |

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.11.39-py3-none-any.whl` and `orbax_checkpoint-0.11.40-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.11.39-py3-none-any.whl"
python inspect_ai_wheel.py "orbax_checkpoint-0.11.40-py3-none-any.whl"
```

[PyPI · 0.11.39 · 2026-05-06](https://pypi.org/project/orbax-checkpoint/0.11.39/#files) · [PyPI · 0.11.40 · 2026-05-19](https://pypi.org/project/orbax-checkpoint/0.11.40/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `Python 3.10.0` as a boundary case. It satisfies the specifier in `orbax-checkpoint 0.11.39` and falls outside the one in 0.11.40. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `Python` used with `orbax-checkpoint 0.11.40` meet both `>=3.10` and `>=3.11`? Which constraint could block a rollback?

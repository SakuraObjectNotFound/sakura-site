---
title: "xformers 0.0.35 · torch in the dependency manifest"
description: "An environment is a group photo. Direct dependencies are just the front row. In xformers, torch went from “==2.9.0” in 0.0.33 to “>=2.10” in 0.0.35."
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/xformers/0.0.35/#files", "publisher": "xformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "装好的环境像张合影，直接依赖只是前排。xformers 0.0.33 → 0.0.35，torch 的声明从「==2.9.0」变为「>=2.10」。"
updatedDate: 2026-12-12
---

## Comparing 0.0.33 with 0.0.35

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.0.33 and 0.0.35. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.0.33 | `==2.9.0` |
| 0.0.35 | `>=2.10` |

## Inspect both wheels

The comparison uses `xformers-0.0.33-cp39-abi3-win_amd64.whl` and `xformers-0.0.35-py39-none-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "xformers-0.0.33-cp39-abi3-win_amd64.whl"
python inspect_ai_wheel.py "xformers-0.0.35-py39-none-win_amd64.whl"
```

[PyPI · 0.0.33 · 2025-11-12](https://pypi.org/project/xformers/0.0.33/#files) · [PyPI · 0.0.35 · 2026-02-20](https://pypi.org/project/xformers/0.0.35/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

Try `torch 2.9` as a boundary case. It satisfies the specifier in `xformers 0.0.33` and falls outside the one in 0.0.35. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `torch` used with `xformers 0.0.35` meet both `==2.9.0` and `>=2.10`? Which constraint could block a rollback?

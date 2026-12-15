---
title: "setfit 1.2.0 · evaluate in the dependency manifest"
description: "In setfit, evaluate went from “>=0.3.0” in 1.1.3 to “>=0.4.6” in 1.2.0. Check the shopping list before the installer starts swapping ingredients."
pubDate: 2026-09-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-04", "source": "https://pypi.org/project/setfit/1.2.0/#files", "publisher": "setfit · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "setfit 1.1.3 → 1.2.0，evaluate 的声明从「>=0.3.0」变为「>=0.4.6」。升级前对一遍采购单，免得安装时现场换菜。"
updatedDate: 2026-12-12
---

## Comparing 1.1.3 with 1.2.0

Find `evaluate` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.3 and 1.2.0. A dependency can also arrive through another package.

| Release | Declaration for evaluate |
|---|---|
| 1.1.3 | `>=0.3.0` |
| 1.2.0 | `>=0.4.6` |

## Inspect both wheels

The comparison uses `setfit-1.1.3-py3-none-any.whl` and `setfit-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "setfit-1.1.3-py3-none-any.whl"
python inspect_ai_wheel.py "setfit-1.2.0-py3-none-any.whl"
```

[PyPI · 1.1.3 · 2025-08-05](https://pypi.org/project/setfit/1.1.3/#files) · [PyPI · 1.2.0 · 2026-09-04](https://pypi.org/project/setfit/1.2.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `evaluate 0.3.0` as a boundary case. It satisfies the specifier in `setfit 1.1.3` and falls outside the one in 1.2.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `evaluate` used with `setfit 1.2.0` meet both `>=0.3.0` and `>=0.4.6`? Which constraint could block a rollback?

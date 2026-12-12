---
title: "setfit 1.2.0 · evaluate in the dependency manifest"
description: "Compare the setfit manifests for 1.1.3 and 1.2.0 to see how evaluate affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-09-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-04", "source": "https://pypi.org/project/setfit/1.2.0/#files", "publisher": "setfit · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 setfit 1.1.3 与 1.2.0 的发行元数据，检查 evaluate 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

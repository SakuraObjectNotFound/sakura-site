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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "setfit-1.1.3-py3-none-any.whl"
python inspect_ai_wheel.py "setfit-1.2.0-py3-none-any.whl"
```

[PyPI · 1.1.3 · 2025-08-05](https://pypi.org/project/setfit/1.1.3/#files) · [PyPI · 1.2.0 · 2026-09-04](https://pypi.org/project/setfit/1.2.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

I would place the project lock entry for evaluate beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `evaluate`? What version would the resolver pick after the upgrade?

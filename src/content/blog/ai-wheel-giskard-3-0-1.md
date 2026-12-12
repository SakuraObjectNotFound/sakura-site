---
title: "giskard 3.0.1 · giskard-checks in the dependency manifest"
description: "Compare the giskard manifests for 3.0.0 and 3.0.1 to see how giskard-checks affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-02", "source": "https://pypi.org/project/giskard/3.0.1/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 giskard 3.0.0 与 3.0.1 的发行元数据，检查 giskard-checks 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "giskard-3.0.0-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-3.0.1-py3-none-any.whl"
```

[PyPI · 3.0.0 · 2026-08-26](https://pypi.org/project/giskard/3.0.0/#files) · [PyPI · 3.0.1 · 2026-10-02](https://pypi.org/project/giskard/3.0.1/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for giskard-checks beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `giskard-checks`? What version would the resolver pick after the upgrade?

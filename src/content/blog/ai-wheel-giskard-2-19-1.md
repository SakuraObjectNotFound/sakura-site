---
title: "giskard 2.19.1 · setuptools in the dependency manifest"
description: "Compare the giskard manifests for 2.19.0 and 2.19.1 to see how setuptools affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://pypi.org/project/giskard/2.19.1/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 giskard 2.19.0 与 2.19.1 的发行元数据，检查 setuptools 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 2.19.0 with 2.19.1

Find `setuptools` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.19.0 and 2.19.1. A dependency can also arrive through another package.

| Release | Declaration for setuptools |
|---|---|
| 2.19.0 | `<70` |
| 2.19.1 | not listed directly |

## Inspect both wheels

The comparison uses `giskard-2.19.0-py3-none-any.whl` and `giskard-2.19.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "giskard-2.19.0-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-2.19.1-py3-none-any.whl"
```

[PyPI · 2.19.0 · 2026-02-10](https://pypi.org/project/giskard/2.19.0/#files) · [PyPI · 2.19.1 · 2026-02-17](https://pypi.org/project/giskard/2.19.1/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would place the project lock entry for setuptools beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `setuptools`? What version would the resolver pick after the upgrade?

---
title: "albucore 0.0.35 · opencv-python-headless in the dependency manifest"
description: "Compare the albucore manifests for 0.0.34 and 0.0.35 to see how opencv-python-headless affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/albucore/0.0.35/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 albucore 0.0.34 与 0.0.35 的发行元数据，检查 opencv-python-headless 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.0.34 with 0.0.35

Find `opencv-python-headless` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.0.34 and 0.0.35. A dependency can also arrive through another package.

| Release | Declaration for opencv-python-headless |
|---|---|
| 0.0.34 | `>=4.9.0.80` |
| 0.0.35 | not listed directly |

## Inspect both wheels

The comparison uses `albucore-0.0.34-py3-none-any.whl` and `albucore-0.0.35-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "albucore-0.0.34-py3-none-any.whl"
python inspect_ai_wheel.py "albucore-0.0.35-py3-none-any.whl"
```

[PyPI · 0.0.34 · 2025-11-15](https://pypi.org/project/albucore/0.0.34/#files) · [PyPI · 0.0.35 · 2026-01-14](https://pypi.org/project/albucore/0.0.35/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would place the project lock entry for opencv-python-headless beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `opencv-python-headless`? What version would the resolver pick after the upgrade?

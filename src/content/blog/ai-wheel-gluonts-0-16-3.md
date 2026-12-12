---
title: "gluonts 0.16.3 · numpy in the dependency manifest"
description: "Compare the gluonts manifests for 0.16.2 and 0.16.3 to see how numpy affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://pypi.org/project/gluonts/0.16.3/#files", "publisher": "gluonts · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 gluonts 0.16.2 与 0.16.3 的发行元数据，检查 numpy 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.16.2 with 0.16.3

Find `numpy` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.16.2 and 0.16.3. A dependency can also arrive through another package.

| Release | Declaration for numpy |
|---|---|
| 0.16.2 | `<2.2,>=1.16` |
| 0.16.3 | `<2.5,>=1.16` |

## Inspect both wheels

The comparison uses `gluonts-0.16.2-py3-none-any.whl` and `gluonts-0.16.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "gluonts-0.16.2-py3-none-any.whl"
python inspect_ai_wheel.py "gluonts-0.16.3-py3-none-any.whl"
```

[PyPI · 0.16.2 · 2025-06-27](https://pypi.org/project/gluonts/0.16.2/#files) · [PyPI · 0.16.3 · 2026-06-29](https://pypi.org/project/gluonts/0.16.3/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would place the project lock entry for numpy beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `numpy`? What version would the resolver pick after the upgrade?

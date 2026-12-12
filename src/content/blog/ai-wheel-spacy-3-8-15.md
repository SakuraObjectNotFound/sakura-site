---
title: "spacy 3.8.15 · click in the dependency manifest"
description: "Compare the spacy manifests for 3.8.14 and 3.8.15 to see how click affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-08-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-07", "source": "https://pypi.org/project/spacy/3.8.15/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 spacy 3.8.14 与 3.8.15 的发行元数据，检查 click 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.8.14 with 3.8.15

Find `click` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.8.14 and 3.8.15. A dependency can also arrive through another package.

| Release | Declaration for click |
|---|---|
| 3.8.14 | not listed directly |
| 3.8.15 | `<9.0.0,>=8.2.1` |

## Inspect both wheels

The comparison uses `spacy-3.8.14-cp313-cp313-macosx_11_0_arm64.whl` and `spacy-3.8.15-cp313-cp313-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "spacy-3.8.14-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.15-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 3.8.14 · 2026-03-29](https://pypi.org/project/spacy/3.8.14/#files) · [PyPI · 3.8.15 · 2026-08-07](https://pypi.org/project/spacy/3.8.15/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would place the project lock entry for click beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `click`? What version would the resolver pick after the upgrade?

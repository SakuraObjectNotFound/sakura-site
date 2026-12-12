---
title: "spacy 3.8.21 · thinc in the dependency manifest"
description: "Compare the spacy manifests for 3.8.18 and 3.8.21 to see how thinc affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-12-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-09", "source": "https://pypi.org/project/spacy/3.8.21/#files", "publisher": "spacy · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 spacy 3.8.18 与 3.8.21 的发行元数据，检查 thinc 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.8.18 with 3.8.21

Find `thinc` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.8.18 and 3.8.21. A dependency can also arrive through another package.

| Release | Declaration for thinc |
|---|---|
| 3.8.18 | `<8.4.0,>=8.3.12` |
| 3.8.21 | `!=9.*,<10.1.0,>=8.3.12` |

## Inspect both wheels

The comparison uses `spacy-3.8.18-cp312-cp312-macosx_11_0_arm64.whl` and `spacy-3.8.21-cp313-cp313-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "spacy-3.8.18-cp312-cp312-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "spacy-3.8.21-cp313-cp313-win_arm64.whl"
```

[PyPI · 3.8.18 · 2026-10-26](https://pypi.org/project/spacy/3.8.18/#files) · [PyPI · 3.8.21 · 2026-12-09](https://pypi.org/project/spacy/3.8.21/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would place the project lock entry for thinc beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `thinc`? What version would the resolver pick after the upgrade?

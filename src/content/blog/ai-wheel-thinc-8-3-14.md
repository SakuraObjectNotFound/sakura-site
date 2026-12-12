---
title: "thinc 8.3.14 · the Python installation requirement"
description: "Compare the thinc manifests for 8.3.13 and 8.3.14 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-25", "source": "https://pypi.org/project/thinc/8.3.14/#files", "publisher": "thinc · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 thinc 8.3.13 与 8.3.14 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 8.3.13 with 8.3.14

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 8.3.13 | `<3.15,>=3.10` |
| 8.3.14 | `<3.16,>=3.10` |

## Inspect both wheels

The comparison uses `thinc-8.3.13-cp313-cp313-macosx_11_0_arm64.whl` and `thinc-8.3.14-cp313-cp313-macosx_11_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "thinc-8.3.13-cp313-cp313-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "thinc-8.3.14-cp313-cp313-macosx_11_0_arm64.whl"
```

[PyPI · 8.3.13 · 2026-03-23](https://pypi.org/project/thinc/8.3.13/#files) · [PyPI · 8.3.14 · 2026-10-25](https://pypi.org/project/thinc/8.3.14/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which Python version does your oldest supported environment use, and which of these two releases can it install?

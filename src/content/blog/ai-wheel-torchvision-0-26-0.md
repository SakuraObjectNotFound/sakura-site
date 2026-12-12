---
title: "torchvision 0.26.0 · the Python installation requirement"
description: "Compare the torchvision manifests for 0.25.0 and 0.26.0 to see how Requires-Python affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/torchvision/0.26.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchvision 0.25.0 与 0.26.0 的发行元数据，检查 Requires-Python 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
---

## What changed in the distributions

| Release | Declaration for Requires-Python |
|---|---|
| 0.25.0 | `>=3.10` |
| 0.26.0 | `>=3.10,!=3.14.1` |

## How to check the evidence

The comparison uses `torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl` and `torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl"
```

[PyPI · 0.25.0 · 2026-01-21](https://pypi.org/project/torchvision/0.25.0/#files) · [PyPI · 0.26.0 · 2026-03-23](https://pypi.org/project/torchvision/0.26.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would place the project lock entry for Requires-Python beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to Requires-Python before release?

---
title: "torchvision 0.28.0 · torch in the dependency manifest"
description: "Compare the torchvision manifests for 0.27.1 and 0.28.0 to see how torch affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-07-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-08", "source": "https://pypi.org/project/torchvision/0.28.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 torchvision 0.27.1 与 0.28.0 的发行元数据，检查 torch 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.27.1 with 0.28.0

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.27.1 and 0.28.0. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.27.1 | `==2.12.1` |
| 0.28.0 | `==2.13.0` |

## Inspect both wheels

The comparison uses `torchvision-0.27.1-cp312-cp312-macosx_14_0_arm64.whl` and `torchvision-0.28.0-cp314-cp314t-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "torchvision-0.27.1-cp312-cp312-macosx_14_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.28.0-cp314-cp314t-macosx_14_0_arm64.whl"
```

[PyPI · 0.27.1 · 2026-06-17](https://pypi.org/project/torchvision/0.27.1/#files) · [PyPI · 0.28.0 · 2026-07-08](https://pypi.org/project/torchvision/0.28.0/#files)

[This month in AI](/ai/month/2026-07/)

## Reflections

I would place the project lock entry for torch beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `torch`? What version would the resolver pick after the upgrade?

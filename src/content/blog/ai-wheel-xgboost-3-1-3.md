---
title: "xgboost 3.1.3 · nvidia-nccl-cu12 in the dependency manifest"
description: "Compare the xgboost manifests for 3.1.2 and 3.1.3 to see how nvidia-nccl-cu12 affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-10", "source": "https://pypi.org/project/xgboost/3.1.3/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 xgboost 3.1.2 与 3.1.3 的发行元数据，检查 nvidia-nccl-cu12 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.1.2 with 3.1.3

Find `nvidia-nccl-cu12` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.1.2 and 3.1.3. A dependency can also arrive through another package.

| Release | Declaration for nvidia-nccl-cu12 |
|---|---|
| 3.1.2 | ` if platform_system == "Linux" and platform_machine != "aarch64"` |
| 3.1.3 | ` if platform_system == "Linux"` |

## Inspect both wheels

The comparison uses `xgboost-3.1.2-py3-none-macosx_12_0_arm64.whl` and `xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "xgboost-3.1.2-py3-none-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl"
```

[PyPI · 3.1.2 · 2025-11-20](https://pypi.org/project/xgboost/3.1.2/#files) · [PyPI · 3.1.3 · 2026-01-10](https://pypi.org/project/xgboost/3.1.3/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would place the project lock entry for nvidia-nccl-cu12 beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `nvidia-nccl-cu12`? What version would the resolver pick after the upgrade?

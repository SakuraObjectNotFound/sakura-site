---
title: "xgboost 3.1.3 · nvidia-nccl-cu12 in the dependency manifest"
description: "Recognise the name? Read the fine print beside it too. In xgboost, nvidia-nccl-cu12 went from “ if platform_system == \"Linux\" and platform_machine != \"aarch64\"” in 3.1.2 to “ if platform_system == \"Linux\"” in 3.1.3."
pubDate: 2026-01-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-10", "source": "https://pypi.org/project/xgboost/3.1.3/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "名字眼熟也得看小字，版本条件就藏在后面。xgboost 3.1.2 → 3.1.3，nvidia-nccl-cu12 的声明从「 if platform_system == \"Linux\" and platform_machine != \"aarch64\"」变为「 if platform_system == \"Linux\"」。"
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

```shell
python inspect_ai_wheel.py "xgboost-3.1.2-py3-none-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl"
```

[PyPI · 3.1.2 · 2025-11-20](https://pypi.org/project/xgboost/3.1.2/#files) · [PyPI · 3.1.3 · 2026-01-10](https://pypi.org/project/xgboost/3.1.3/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

I would check the machine architecture first. On Linux aarch64, 3.1.2 excludes this dependency. The 3.1.3 marker checks only the system name. Try resolving the same requirements on both Linux x86_64 and aarch64.

## A question to consider

How would each marker evaluate on a macOS laptop and on a Linux aarch64 deployment host?

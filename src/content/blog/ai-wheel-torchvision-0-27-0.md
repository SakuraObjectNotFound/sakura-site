---
title: "torchvision 0.27.0 · torch in the dependency manifest"
description: "In torchvision, torch went from “==2.11.0” in 0.26.0 to “==2.12.0” in 0.27.0. Ask the wheel who’s invited and the lockfile who actually came."
pubDate: 2026-05-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-13", "source": "https://pypi.org/project/torchvision/0.27.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "torchvision 0.26.0 → 0.27.0，torch 的声明从「==2.11.0」变为「==2.12.0」。这趟升级带谁同行，发行包和锁文件得分开问。"
updatedDate: 2026-12-12
---

## Comparing 0.26.0 with 0.27.0

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.26.0 and 0.27.0. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.26.0 | `==2.11.0` |
| 0.27.0 | `==2.12.0` |

## Inspect both wheels

The comparison uses `torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl` and `torchvision-0.27.0-cp311-cp311-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.27.0-cp311-cp311-macosx_14_0_arm64.whl"
```

[PyPI · 0.26.0 · 2026-03-23](https://pypi.org/project/torchvision/0.26.0/#files) · [PyPI · 0.27.0 · 2026-05-13](https://pypi.org/project/torchvision/0.27.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

Try `torch 2.11.0` as a boundary case. It satisfies the specifier in `torchvision 0.26.0` and falls outside the one in 0.27.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `torch` used with `torchvision 0.27.0` meet both `==2.11.0` and `==2.12.0`? Which constraint could block a rollback?

---
title: "torchvision 0.26.0 · the Python installation requirement"
description: "Read the fine print once more from inside the build image. In torchvision, Requires-Python went from “>=3.10” in 0.25.0 to “>=3.10,!=3.14.1” in 0.26.0."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/torchvision/0.26.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "这个版本号值得在构建镜像里再念一遍。torchvision 0.25.0 → 0.26.0，Requires-Python 的声明从「>=3.10」变为「>=3.10,!=3.14.1」。"
updatedDate: 2026-12-12
---

## Comparing 0.25.0 with 0.26.0

Check the interpreter in the deployment image with `python --version`. Compare that version with both `Requires-Python` entries below. A local install on a newer interpreter can hide a deployment failure.

| Release | Declaration for Requires-Python |
|---|---|
| 0.25.0 | `>=3.10` |
| 0.26.0 | `>=3.10,!=3.14.1` |

## Inspect both wheels

The comparison uses `torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl` and `torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.26.0-cp313-cp313-macosx_12_0_arm64.whl"
```

[PyPI · 0.25.0 · 2026-01-21](https://pypi.org/project/torchvision/0.25.0/#files) · [PyPI · 0.26.0 · 2026-03-23](https://pypi.org/project/torchvision/0.26.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

The `Python` declarations differ between 0.25.0 and `torchvision 0.26.0`. Testing the version numbers in the two specifiers produced the same decisions for those samples. Those examples alone do not establish equivalence.

## A question to consider

Does the version of `Python` used with `torchvision 0.26.0` meet both `>=3.10` and `>=3.10,!=3.14.1`? Which constraint could block a rollback?

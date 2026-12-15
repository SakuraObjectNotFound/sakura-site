---
title: "torchvision 0.27.1 · torch in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In torchvision, torch went from “==2.12.0” in 0.27.0 to “==2.12.1” in 0.27.1."
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/torchvision/0.27.1/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。torchvision 0.27.0 → 0.27.1，torch 的声明从「==2.12.0」变为「==2.12.1」。"
updatedDate: 2026-12-12
---

## Comparing 0.27.0 with 0.27.1

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.27.0 and 0.27.1. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.27.0 | `==2.12.0` |
| 0.27.1 | `==2.12.1` |

## Inspect both wheels

The comparison uses `torchvision-0.27.0-cp311-cp311-macosx_14_0_arm64.whl` and `torchvision-0.27.1-cp312-cp312-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchvision-0.27.0-cp311-cp311-macosx_14_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.27.1-cp312-cp312-macosx_14_0_arm64.whl"
```

[PyPI · 0.27.0 · 2026-05-13](https://pypi.org/project/torchvision/0.27.0/#files) · [PyPI · 0.27.1 · 2026-06-17](https://pypi.org/project/torchvision/0.27.1/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

Try `torch 2.12.0` as a boundary case. It satisfies the specifier in `torchvision 0.27.0` and falls outside the one in 0.27.1. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `torch` used with `torchvision 0.27.1` meet both `==2.12.0` and `==2.12.1`? Which constraint could block a rollback?

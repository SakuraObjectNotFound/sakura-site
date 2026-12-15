---
title: "torchvision 0.25.0 · torch in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In torchvision, torch went from “==2.9.1” in 0.24.1 to “==2.10.0” in 0.25.0."
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/torchvision/0.25.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。torchvision 0.24.1 → 0.25.0，torch 的声明从「==2.9.1」变为「==2.10.0」。"
updatedDate: 2026-12-12
---

## Comparing 0.24.1 with 0.25.0

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.24.1 and 0.25.0. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.24.1 | `==2.9.1` |
| 0.25.0 | `==2.10.0` |

## Inspect both wheels

The comparison uses `torchvision-0.24.1-cp312-cp312-macosx_11_0_arm64.whl` and `torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchvision-0.24.1-cp312-cp312-macosx_11_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.25.0-cp313-cp313-macosx_12_0_arm64.whl"
```

[PyPI · 0.24.1 · 2025-11-12](https://pypi.org/project/torchvision/0.24.1/#files) · [PyPI · 0.25.0 · 2026-01-21](https://pypi.org/project/torchvision/0.25.0/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

Try `torch 2.9.1` as a boundary case. It satisfies the specifier in `torchvision 0.24.1` and falls outside the one in 0.25.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `torch` used with `torchvision 0.25.0` meet both `==2.9.1` and `==2.10.0`? Which constraint could block a rollback?

---
title: "torchvision 0.29.0 · torch in the dependency manifest"
description: "Find the seat in your lockfile, then check the new guest list. In torchvision, torch went from “==2.13.0” in 0.28.0 to “==2.14.0” in 0.29.0."
pubDate: 2026-09-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-02", "source": "https://pypi.org/project/torchvision/0.29.0/#files", "publisher": "torchvision · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "先在锁文件里找座位，再看新版的名单。torchvision 0.28.0 → 0.29.0，torch 的声明从「==2.13.0」变为「==2.14.0」。"
updatedDate: 2026-12-12
---

## Comparing 0.28.0 with 0.29.0

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.28.0 and 0.29.0. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 0.28.0 | `==2.13.0` |
| 0.29.0 | `==2.14.0` |

## Inspect both wheels

The comparison uses `torchvision-0.28.0-cp314-cp314t-macosx_14_0_arm64.whl` and `torchvision-0.29.0-cp310-cp310-win_amd64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "torchvision-0.28.0-cp314-cp314t-macosx_14_0_arm64.whl"
python inspect_ai_wheel.py "torchvision-0.29.0-cp310-cp310-win_amd64.whl"
```

[PyPI · 0.28.0 · 2026-07-08](https://pypi.org/project/torchvision/0.28.0/#files) · [PyPI · 0.29.0 · 2026-09-02](https://pypi.org/project/torchvision/0.29.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

Try `torch 2.13.0` as a boundary case. It satisfies the specifier in `torchvision 0.28.0` and falls outside the one in 0.29.0. This tests one constraint. Installation also depends on the platform and the rest of the dependency tree.

## A question to consider

Does the version of `torch` used with `torchvision 0.29.0` meet both `==2.13.0` and `==2.14.0`? Which constraint could block a rollback?

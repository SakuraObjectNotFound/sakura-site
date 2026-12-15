---
title: "albucore 0.0.35 · opencv-python-headless in the dependency manifest"
description: "A package has friends of friends. Direct requirements tell just one layer of the story. In albucore, opencv-python-headless went from “>=4.9.0.80” in 0.0.34 to “no direct entry” in 0.0.35."
pubDate: 2026-01-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-14", "source": "https://pypi.org/project/albucore/0.0.35/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "包管理器有自己的朋友圈，直接依赖只占一层。albucore 0.0.34 → 0.0.35，opencv-python-headless 的声明从「>=4.9.0.80」变为「未列入直接依赖」。"
updatedDate: 2026-12-12
---

## Comparing 0.0.34 with 0.0.35

Find `opencv-python-headless` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.0.34 and 0.0.35. A dependency can also arrive through another package.

| Release | Declaration for opencv-python-headless |
|---|---|
| 0.0.34 | `>=4.9.0.80` |
| 0.0.35 | not listed directly |

## Inspect both wheels

The comparison uses `albucore-0.0.34-py3-none-any.whl` and `albucore-0.0.35-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "albucore-0.0.34-py3-none-any.whl"
python inspect_ai_wheel.py "albucore-0.0.35-py3-none-any.whl"
```

[PyPI · 0.0.34 · 2025-11-15](https://pypi.org/project/albucore/0.0.34/#files) · [PyPI · 0.0.35 · 2026-01-14](https://pypi.org/project/albucore/0.0.35/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

`albucore 0.0.35` omits `opencv-python-headless` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `albucore 0.0.35`, which package in your environment sets the tightest constraint on `opencv-python-headless`? What version would the resolver pick after the upgrade?

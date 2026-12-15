---
title: "fireworks-ai 1.2.29 · certifi in the dependency manifest"
description: "Find the seat in your lockfile, then check the new guest list. In fireworks-ai, certifi went from “no direct entry” in 1.2.28 to “>=2026.10.19” in 1.2.29."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/fireworks-ai/1.2.29/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "先在锁文件里找座位，再看新版的名单。fireworks-ai 1.2.28 → 1.2.29，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。"
updatedDate: 2026-12-12
---

## Comparing 1.2.28 with 1.2.29

Find `certifi` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.28 and 1.2.29. A dependency can also arrive through another package.

| Release | Declaration for certifi |
|---|---|
| 1.2.28 | not listed directly |
| 1.2.29 | `>=2026.10.19` |

## Inspect both wheels

The comparison uses `fireworks_ai-1.2.28-py3-none-any.whl` and `fireworks_ai-1.2.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.28-py3-none-any.whl"
python inspect_ai_wheel.py "fireworks_ai-1.2.29-py3-none-any.whl"
```

[PyPI · 1.2.28 · 2026-10-20](https://pypi.org/project/fireworks-ai/1.2.28/#files) · [PyPI · 1.2.29 · 2026-10-21](https://pypi.org/project/fireworks-ai/1.2.29/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

`fireworks-ai 1.2.29` lists `certifi` as a direct dependency. I would check the 1.2.28 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `fireworks-ai 1.2.29`, which package in your environment sets the tightest constraint on `certifi`? What version would the resolver pick after the upgrade?

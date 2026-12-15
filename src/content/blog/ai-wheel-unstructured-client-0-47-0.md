---
title: "unstructured-client 0.47.0 · certifi in the dependency manifest"
description: "In unstructured-client, certifi went from “no direct entry” in 0.46.4 to “>=2026.10.19” in 0.47.0. Who invited it into the environment? Start with the wheel’s guest list."
pubDate: 2026-11-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-05", "source": "https://pypi.org/project/unstructured-client/0.47.0/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "unstructured-client 0.46.4 → 0.47.0，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。谁把它带进环境的？先翻发行包的直接依赖。"
updatedDate: 2026-12-12
---

## Comparing 0.46.4 with 0.47.0

Find `certifi` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.46.4 and 0.47.0. A dependency can also arrive through another package.

| Release | Declaration for certifi |
|---|---|
| 0.46.4 | not listed directly |
| 0.47.0 | `>=2026.10.19` |

## Inspect both wheels

The comparison uses `unstructured_client-0.46.4-py3-none-any.whl` and `unstructured_client-0.47.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unstructured_client-0.46.4-py3-none-any.whl"
python inspect_ai_wheel.py "unstructured_client-0.47.0-py3-none-any.whl"
```

[PyPI · 0.46.4 · 2026-10-19](https://pypi.org/project/unstructured-client/0.46.4/#files) · [PyPI · 0.47.0 · 2026-11-05](https://pypi.org/project/unstructured-client/0.47.0/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`unstructured-client 0.47.0` lists `certifi` as a direct dependency. I would check the 0.46.4 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `unstructured-client 0.47.0`, which package in your environment sets the tightest constraint on `certifi`? What version would the resolver pick after the upgrade?

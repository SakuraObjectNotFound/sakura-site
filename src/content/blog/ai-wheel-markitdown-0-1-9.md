---
title: "markitdown 0.1.9 · certifi in the dependency manifest"
description: "A direct requirement changed its tune. Ask the lockfile for its side. In markitdown, certifi went from “no direct entry” in 0.1.8 to “>=2026.10.19” in 0.1.9."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/markitdown/0.1.9/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "直接依赖改了口风，别忘了问问锁文件。markitdown 0.1.8 → 0.1.9，certifi 的声明从「未列入直接依赖」变为「>=2026.10.19」。"
updatedDate: 2026-12-12
---

## Comparing 0.1.8 with 0.1.9

Find `certifi` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.1.8 and 0.1.9. A dependency can also arrive through another package.

| Release | Declaration for certifi |
|---|---|
| 0.1.8 | not listed directly |
| 0.1.9 | `>=2026.10.19` |

## Inspect both wheels

The comparison uses `markitdown-0.1.8-py3-none-any.whl` and `markitdown-0.1.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "markitdown-0.1.8-py3-none-any.whl"
python inspect_ai_wheel.py "markitdown-0.1.9-py3-none-any.whl"
```

[PyPI · 0.1.8 · 2026-09-21](https://pypi.org/project/markitdown/0.1.8/#files) · [PyPI · 0.1.9 · 2026-10-21](https://pypi.org/project/markitdown/0.1.9/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

`markitdown 0.1.9` lists `certifi` as a direct dependency. I would check the 0.1.8 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `markitdown 0.1.9`, which package in your environment sets the tightest constraint on `certifi`? What version would the resolver pick after the upgrade?

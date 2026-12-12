---
title: "markitdown 0.1.9 · certifi in the dependency manifest"
description: "Compare the markitdown manifests for 0.1.8 and 0.1.9 to see how certifi affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/markitdown/0.1.9/#files", "publisher": "markitdown · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 markitdown 0.1.8 与 0.1.9 的发行元数据，检查 certifi 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

---
title: "paddleocr 3.6.0 · aiohttp in the dependency manifest"
description: "Compare the paddleocr manifests for 3.5.0 and 3.6.0 to see how aiohttp affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://pypi.org/project/paddleocr/3.6.0/#files", "publisher": "paddleocr · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 paddleocr 3.5.0 与 3.6.0 的发行元数据，检查 aiohttp 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 3.5.0 with 3.6.0

Find `aiohttp` in the lockfile for your deployed application. Compare the pinned version with the declarations for 3.5.0 and 3.6.0. A dependency can also arrive through another package.

| Release | Declaration for aiohttp |
|---|---|
| 3.5.0 | not listed directly |
| 3.6.0 | `>=3.8.0` |

## Inspect both wheels

The comparison uses `paddleocr-3.5.0-py3-none-any.whl` and `paddleocr-3.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "paddleocr-3.5.0-py3-none-any.whl"
python inspect_ai_wheel.py "paddleocr-3.6.0-py3-none-any.whl"
```

[PyPI · 3.5.0 · 2026-04-21](https://pypi.org/project/paddleocr/3.5.0/#files) · [PyPI · 3.6.0 · 2026-05-28](https://pypi.org/project/paddleocr/3.6.0/#files)

[This month in AI](/ai/month/2026-05/)

## Reflections

`paddleocr 3.6.0` lists `aiohttp` as a direct dependency. I would check the 3.5.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `paddleocr 3.6.0`, which package in your environment sets the tightest constraint on `aiohttp`? What version would the resolver pick after the upgrade?

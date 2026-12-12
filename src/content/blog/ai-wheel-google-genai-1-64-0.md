---
title: "google-genai 1.64.0 · aiohttp in the dependency manifest"
description: "Compare the google-genai manifests for 1.63.0 and 1.64.0 to see how aiohttp affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/google-genai/1.64.0/#files", "publisher": "google-genai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 google-genai 1.63.0 与 1.64.0 的发行元数据，检查 aiohttp 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.63.0 with 1.64.0

Find `aiohttp` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.63.0 and 1.64.0. A dependency can also arrive through another package.

| Release | Declaration for aiohttp |
|---|---|
| 1.63.0 | not listed directly |
| 1.64.0 | `>=3.10.11` |

## Inspect both wheels

The comparison uses `google_genai-1.63.0-py3-none-any.whl` and `google_genai-1.64.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_genai-1.63.0-py3-none-any.whl"
python inspect_ai_wheel.py "google_genai-1.64.0-py3-none-any.whl"
```

[PyPI · 1.63.0 · 2026-02-11](https://pypi.org/project/google-genai/1.63.0/#files) · [PyPI · 1.64.0 · 2026-02-19](https://pypi.org/project/google-genai/1.64.0/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`google-genai 1.64.0` lists `aiohttp` as a direct dependency. I would check the 1.63.0 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `google-genai 1.64.0`, which package in your environment sets the tightest constraint on `aiohttp`? What version would the resolver pick after the upgrade?

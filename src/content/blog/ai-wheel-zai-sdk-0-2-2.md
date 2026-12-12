---
title: "zai-sdk 0.2.2 · sniffio in the dependency manifest"
description: "Compare the zai-sdk manifests for 0.2.1 and 0.2.2 to see how sniffio affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/zai-sdk/0.2.2/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 zai-sdk 0.2.1 与 0.2.2 的发行元数据，检查 sniffio 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 0.2.1 with 0.2.2

Find `sniffio` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.2.1 and 0.2.2. A dependency can also arrive through another package.

| Release | Declaration for sniffio |
|---|---|
| 0.2.1 | not listed directly |
| 0.2.2 | `>=1.3.1` |

## Inspect both wheels

The comparison uses `zai_sdk-0.2.1-py3-none-any.whl` and `zai_sdk-0.2.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "zai_sdk-0.2.1-py3-none-any.whl"
python inspect_ai_wheel.py "zai_sdk-0.2.2-py3-none-any.whl"
```

[PyPI · 0.2.1 · 2026-01-12](https://pypi.org/project/zai-sdk/0.2.1/#files) · [PyPI · 0.2.2 · 2026-02-02](https://pypi.org/project/zai-sdk/0.2.2/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`zai-sdk 0.2.2` lists `sniffio` as a direct dependency. I would check the 0.2.1 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `zai-sdk 0.2.2`, which package in your environment sets the tightest constraint on `sniffio`? What version would the resolver pick after the upgrade?

---
title: "zai-sdk 0.2.2 · sniffio in the dependency manifest"
description: "In zai-sdk, sniffio went from “no direct entry” in 0.2.1 to “>=1.3.1” in 0.2.2. An environment is a group photo. Direct dependencies are just the front row."
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/zai-sdk/0.2.2/#files", "publisher": "zai-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "zai-sdk 0.2.1 → 0.2.2，sniffio 的声明从「未列入直接依赖」变为「>=1.3.1」。装好的环境像张合影，直接依赖只是前排。"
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

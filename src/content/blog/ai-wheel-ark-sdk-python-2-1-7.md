---
title: "ark-sdk-python 2.1.7 · openpyxl in the dependency manifest"
description: "In ark-sdk-python, openpyxl went from “no direct entry” in 2.1.4 to “unspecified” in 2.1.7. An environment is a group photo. Direct dependencies are just the front row."
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/ark-sdk-python/2.1.7/#files", "publisher": "ark-sdk-python · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "ark-sdk-python 2.1.4 → 2.1.7，openpyxl 的声明从「未列入直接依赖」变为「未限定版本」。装好的环境像张合影，直接依赖只是前排。"
updatedDate: 2026-12-12
---

## Comparing 2.1.4 with 2.1.7

Find `openpyxl` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.1.4 and 2.1.7. A dependency can also arrive through another package.

| Release | Declaration for openpyxl |
|---|---|
| 2.1.4 | not listed directly |
| 2.1.7 | any version |

## Inspect both wheels

The comparison uses `ark_sdk_python-2.1.4-py3-none-any.whl` and `ark_sdk_python-2.1.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ark_sdk_python-2.1.4-py3-none-any.whl"
python inspect_ai_wheel.py "ark_sdk_python-2.1.7-py3-none-any.whl"
```

[PyPI · 2.1.4 · 2025-11-16](https://pypi.org/project/ark-sdk-python/2.1.4/#files) · [PyPI · 2.1.7 · 2026-10-29](https://pypi.org/project/ark-sdk-python/2.1.7/#files)

[This month in AI](/ai/month/2026-10/)

## Reflections

`ark-sdk-python 2.1.7` lists `openpyxl` as a direct dependency. I would check the 2.1.4 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `ark-sdk-python 2.1.7`, which package in your environment sets the tightest constraint on `openpyxl`? What version would the resolver pick after the upgrade?

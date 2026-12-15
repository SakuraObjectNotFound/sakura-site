---
title: "albucore 0.1.0 · numkong in the dependency manifest"
description: "In albucore, numkong went from “no direct entry” in 0.0.41 to “>=7.0.0” in 0.1.0. Recognise the name? Read the fine print beside it too."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/albucore/0.1.0/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "albucore 0.0.41 → 0.1.0，numkong 的声明从「未列入直接依赖」变为「>=7.0.0」。名字眼熟也得看小字，版本条件就藏在后面。"
updatedDate: 2026-12-12
---

## Comparing 0.0.41 with 0.1.0

Find `numkong` in the lockfile for your deployed application. Compare the pinned version with the declarations for 0.0.41 and 0.1.0. A dependency can also arrive through another package.

| Release | Declaration for numkong |
|---|---|
| 0.0.41 | not listed directly |
| 0.1.0 | `>=7.0.0` |

## Inspect both wheels

The comparison uses `albucore-0.0.41-py3-none-any.whl` and `albucore-0.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "albucore-0.0.41-py3-none-any.whl"
python inspect_ai_wheel.py "albucore-0.1.0-py3-none-any.whl"
```

[PyPI · 0.0.41 · 2026-02-26](https://pypi.org/project/albucore/0.0.41/#files) · [PyPI · 0.1.0 · 2026-03-23](https://pypi.org/project/albucore/0.1.0/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

`albucore 0.1.0` lists `numkong` as a direct dependency. I would check the 0.0.41 lockfile for an existing transitive installation. If it was already there, the resolver still has another requirement to satisfy.

## A question to consider

When moving to `albucore 0.1.0`, which package in your environment sets the tightest constraint on `numkong`? What version would the resolver pick after the upgrade?

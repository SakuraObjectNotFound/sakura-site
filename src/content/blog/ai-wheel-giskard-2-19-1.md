---
title: "giskard 2.19.1 · setuptools in the dependency manifest"
description: "Lay both ingredient labels flat and spot the substitution. In giskard, setuptools went from “<70” in 2.19.0 to “no direct entry” in 2.19.1."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://pypi.org/project/giskard/2.19.1/#files", "publisher": "giskard · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "两张配料表摊开，找出那味变了的料。giskard 2.19.0 → 2.19.1，setuptools 的声明从「<70」变为「未列入直接依赖」。"
updatedDate: 2026-12-12
---

## Comparing 2.19.0 with 2.19.1

Find `setuptools` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.19.0 and 2.19.1. A dependency can also arrive through another package.

| Release | Declaration for setuptools |
|---|---|
| 2.19.0 | `<70` |
| 2.19.1 | not listed directly |

## Inspect both wheels

The comparison uses `giskard-2.19.0-py3-none-any.whl` and `giskard-2.19.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "giskard-2.19.0-py3-none-any.whl"
python inspect_ai_wheel.py "giskard-2.19.1-py3-none-any.whl"
```

[PyPI · 2.19.0 · 2026-02-10](https://pypi.org/project/giskard/2.19.0/#files) · [PyPI · 2.19.1 · 2026-02-17](https://pypi.org/project/giskard/2.19.1/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`giskard 2.19.1` omits `setuptools` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `giskard 2.19.1`, which package in your environment sets the tightest constraint on `setuptools`? What version would the resolver pick after the upgrade?

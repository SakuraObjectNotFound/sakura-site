---
title: "outlines 1.3.3 · jsonpath-ng in the dependency manifest"
description: "Roll call for dependencies. Which version is sitting in the lockfile? In outlines, jsonpath-ng went from “unspecified” in 1.3.2 to “no direct entry” in 1.3.3."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://pypi.org/project/outlines/1.3.3/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "依赖名单重新点名，锁文件里坐着哪一版？outlines 1.3.2 → 1.3.3，jsonpath-ng 的声明从「未限定版本」变为「未列入直接依赖」。"
updatedDate: 2026-12-12
---

## Comparing 1.3.2 with 1.3.3

Find `jsonpath-ng` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.3.2 and 1.3.3. A dependency can also arrive through another package.

| Release | Declaration for jsonpath-ng |
|---|---|
| 1.3.2 | any version |
| 1.3.3 | not listed directly |

## Inspect both wheels

The comparison uses `outlines-1.3.2-py3-none-any.whl` and `outlines-1.3.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "outlines-1.3.2-py3-none-any.whl"
python inspect_ai_wheel.py "outlines-1.3.3-py3-none-any.whl"
```

[PyPI · 1.3.2 · 2026-07-20](https://pypi.org/project/outlines/1.3.2/#files) · [PyPI · 1.3.3 · 2026-08-06](https://pypi.org/project/outlines/1.3.3/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`outlines 1.3.3` omits `jsonpath-ng` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `outlines 1.3.3`, which package in your environment sets the tightest constraint on `jsonpath-ng`? What version would the resolver pick after the upgrade?

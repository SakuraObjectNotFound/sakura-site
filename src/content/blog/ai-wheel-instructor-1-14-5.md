---
title: "instructor 1.14.5 · ty in the dependency manifest"
description: "Recognise the name? Read the fine print beside it too. In instructor, ty went from “>=0.0.1a23” in 1.14.4 to “no direct entry” in 1.14.5."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/instructor/1.14.5/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "名字眼熟也得看小字，版本条件就藏在后面。instructor 1.14.4 → 1.14.5，ty 的声明从「>=0.0.1a23」变为「未列入直接依赖」。"
updatedDate: 2026-12-12
---

## Comparing 1.14.4 with 1.14.5

Find `ty` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.14.4 and 1.14.5. A dependency can also arrive through another package.

| Release | Declaration for ty |
|---|---|
| 1.14.4 | `>=0.0.1a23` |
| 1.14.5 | not listed directly |

## Inspect both wheels

The comparison uses `instructor-1.14.4-py3-none-any.whl` and `instructor-1.14.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "instructor-1.14.4-py3-none-any.whl"
python inspect_ai_wheel.py "instructor-1.14.5-py3-none-any.whl"
```

[PyPI · 1.14.4 · 2026-01-16](https://pypi.org/project/instructor/1.14.4/#files) · [PyPI · 1.14.5 · 2026-01-29](https://pypi.org/project/instructor/1.14.5/#files)

[This month in AI](/ai/month/2026-01/)

## Reflections

`instructor 1.14.5` omits `ty` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `instructor 1.14.5`, which package in your environment sets the tightest constraint on `ty`? What version would the resolver pick after the upgrade?

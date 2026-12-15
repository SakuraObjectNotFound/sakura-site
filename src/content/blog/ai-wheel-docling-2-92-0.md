---
title: "docling 2.92.0 · torch in the dependency manifest"
description: "Lay both ingredient labels flat and spot the substitution. In docling, torch went from “<3.0.0,>=2.2.2” in 2.91.0 to “no direct entry” in 2.92.0."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/docling/2.92.0/#files", "publisher": "docling · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "两张配料表摊开，找出那味变了的料。docling 2.91.0 → 2.92.0，torch 的声明从「<3.0.0,>=2.2.2」变为「未列入直接依赖」。"
updatedDate: 2026-12-12
---

## Comparing 2.91.0 with 2.92.0

Find `torch` in the lockfile for your deployed application. Compare the pinned version with the declarations for 2.91.0 and 2.92.0. A dependency can also arrive through another package.

| Release | Declaration for torch |
|---|---|
| 2.91.0 | `<3.0.0,>=2.2.2` |
| 2.92.0 | not listed directly |

## Inspect both wheels

The comparison uses `docling-2.91.0-py3-none-any.whl` and `docling-2.92.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling-2.91.0-py3-none-any.whl"
python inspect_ai_wheel.py "docling-2.92.0-py3-none-any.whl"
```

[PyPI · 2.91.0 · 2026-04-23](https://pypi.org/project/docling/2.91.0/#files) · [PyPI · 2.92.0 · 2026-04-29](https://pypi.org/project/docling/2.92.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

`docling 2.92.0` omits `torch` from its direct dependencies. If the application imports it too, a successful import in an older environment can hide a missing declaration. I would check again after a clean installation.

## A question to consider

When moving to `docling 2.92.0`, which package in your environment sets the tightest constraint on `torch`? What version would the resolver pick after the upgrade?

---
title: "instructor 1.14.5 · ty in the dependency manifest"
description: "Compare the instructor manifests for 1.14.4 and 1.14.5 to see how ty affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/instructor/1.14.5/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 instructor 1.14.4 与 1.14.5 的发行元数据，检查 ty 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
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

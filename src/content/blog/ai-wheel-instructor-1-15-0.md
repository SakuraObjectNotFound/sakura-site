---
title: "instructor 1.15.0 · diskcache in the dependency manifest"
description: "Compare the instructor manifests for 1.14.5 and 1.15.0 to see how diskcache affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/instructor/1.15.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 instructor 1.14.5 与 1.15.0 的发行元数据，检查 diskcache 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.14.5 with 1.15.0

Find `diskcache` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.14.5 and 1.15.0. A dependency can also arrive through another package.

| Release | Declaration for diskcache |
|---|---|
| 1.14.5 | `>=5.6.3` |
| 1.15.0 | not listed directly |

## Inspect both wheels

The comparison uses `instructor-1.14.5-py3-none-any.whl` and `instructor-1.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "instructor-1.14.5-py3-none-any.whl"
python inspect_ai_wheel.py "instructor-1.15.0-py3-none-any.whl"
```

[PyPI · 1.14.5 · 2026-01-29](https://pypi.org/project/instructor/1.14.5/#files) · [PyPI · 1.15.0 · 2026-04-02](https://pypi.org/project/instructor/1.15.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would place the project lock entry for diskcache beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `diskcache`? What version would the resolver pick after the upgrade?

---
title: "langgraph 1.2.23 · langgraph-prebuilt in the dependency manifest"
description: "Compare the langgraph manifests for 1.2.22 and 1.2.23 to see how langgraph-prebuilt affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://pypi.org/project/langgraph/1.2.23/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 1.2.22 与 1.2.23 的发行元数据，检查 langgraph-prebuilt 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.2.22 with 1.2.23

Find `langgraph-prebuilt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.2.22 and 1.2.23. A dependency can also arrive through another package.

| Release | Declaration for langgraph-prebuilt |
|---|---|
| 1.2.22 | `<1.2.0,>=1.1.0` |
| 1.2.23 | `<1.2.0,>=1.1.3` |

## Inspect both wheels

The comparison uses `langgraph-1.2.22-py3-none-any.whl` and `langgraph-1.2.23-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.2.22-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.2.23-py3-none-any.whl"
```

[PyPI · 1.2.22 · 2026-11-14](https://pypi.org/project/langgraph/1.2.22/#files) · [PyPI · 1.2.23 · 2026-11-19](https://pypi.org/project/langgraph/1.2.23/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would place the project lock entry for langgraph-prebuilt beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `langgraph-prebuilt`? What version would the resolver pick after the upgrade?

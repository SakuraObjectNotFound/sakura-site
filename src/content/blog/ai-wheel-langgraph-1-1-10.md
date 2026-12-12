---
title: "langgraph 1.1.10 · langgraph-prebuilt in the dependency manifest"
description: "Compare the langgraph manifests for 1.1.9 and 1.1.10 to see how langgraph-prebuilt affects environment reproduction. The wheel names and inspection steps identify the original evidence."
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://pypi.org/project/langgraph/1.1.10/#files", "publisher": "langgraph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langgraph 1.1.9 与 1.1.10 的发行元数据，检查 langgraph-prebuilt 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
updatedDate: 2026-12-12
---

## Comparing 1.1.9 with 1.1.10

Find `langgraph-prebuilt` in the lockfile for your deployed application. Compare the pinned version with the declarations for 1.1.9 and 1.1.10. A dependency can also arrive through another package.

| Release | Declaration for langgraph-prebuilt |
|---|---|
| 1.1.9 | `<1.1.0,>=1.0.9` |
| 1.1.10 | `<1.1.0,>=1.0.12` |

## Inspect both wheels

The comparison uses `langgraph-1.1.9-py3-none-any.whl` and `langgraph-1.1.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph-1.1.9-py3-none-any.whl"
python inspect_ai_wheel.py "langgraph-1.1.10-py3-none-any.whl"
```

[PyPI · 1.1.9 · 2026-04-21](https://pypi.org/project/langgraph/1.1.9/#files) · [PyPI · 1.1.10 · 2026-04-27](https://pypi.org/project/langgraph/1.1.10/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would place the project lock entry for langgraph-prebuilt beside these declarations. A manifest constrains the resolver; the installed environment also depends on the lock and other dependencies.

## A question to consider

Which package in your environment sets the tightest constraint on `langgraph-prebuilt`? What version would the resolver pick after the upgrade?

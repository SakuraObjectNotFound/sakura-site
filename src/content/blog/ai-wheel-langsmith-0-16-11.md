---
title: "langsmith 0.16.11 · DataPlanesResource.create adds the named parameter custom_hostname"
description: "Comparing the 0.16.10 and 0.16.11 Python distributions reveals a change to DataPlanesResource.create. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langsmith/0.16.11/#files", "publisher": "langsmith · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langsmith 的 0.16.10 和 0.16.11 两份 Python 发行文件，DataPlanesResource.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.16.10 with 0.16.11

Compare the signature of `langsmith.resources.data_planes.DataPlanesResource.create` in 0.16.10 and 0.16.11. Start with the arguments your application passes by name.

- New named parameters · `custom_hostname`

## Inspect both wheels

The comparison uses `langsmith-0.16.10-py3-none-any.whl` and `langsmith-0.16.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langsmith-0.16.10-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
python inspect_ai_wheel.py "langsmith-0.16.11-py3-none-any.whl" "langsmith.resources.data_planes.DataPlanesResource.create"
```

[PyPI · 0.16.10 · 2026-12-08](https://pypi.org/project/langsmith/0.16.10/#files) · [PyPI · 0.16.11 · 2026-12-10](https://pypi.org/project/langsmith/0.16.11/#files)

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `custom_hostname` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create` use when you omit `custom_hostname` in 0.16.11? Which observable result would you compare with 0.16.10?

---
title: "pymilvus 3.0.2 · Prepare.get_persistent_segment_info_request adds the named parameter states"
description: "Comparing the 3.0.1 and 3.0.2 Python distributions reveals a change to Prepare.get_persistent_segment_info_request. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/pymilvus/3.0.2/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pymilvus 的 3.0.1 和 3.0.2 两份 Python 发行文件，Prepare.get_persistent_segment_info_request 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.0.1 with 3.0.2

Compare the signature of `pymilvus.client.prepare.Prepare.get_persistent_segment_info_request` in 3.0.1 and 3.0.2. Start with the arguments your application passes by name.

- New named parameters · `states`

## Inspect both wheels

The comparison uses `pymilvus-3.0.1-py3-none-any.whl` and `pymilvus-3.0.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymilvus-3.0.1-py3-none-any.whl" "pymilvus.client.prepare.Prepare.get_persistent_segment_info_request"
python inspect_ai_wheel.py "pymilvus-3.0.2-py3-none-any.whl" "pymilvus.client.prepare.Prepare.get_persistent_segment_info_request"
```

[PyPI · 3.0.1 · 2026-07-29](https://pypi.org/project/pymilvus/3.0.1/#files) · [PyPI · 3.0.2 · 2026-09-18](https://pypi.org/project/pymilvus/3.0.2/#files)

## A regression check for your project

Take a working 3.0.1 call to `get_persistent_segment_info_request` and repeat it on 3.0.2 with the same arguments. Then pass `states` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.2.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `states` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_persistent_segment_info_request` use when you omit `states` in 3.0.2? Which observable result would you compare with 3.0.1?

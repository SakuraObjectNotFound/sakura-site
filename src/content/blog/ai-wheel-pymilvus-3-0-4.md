---
title: "pymilvus 3.0.4 · global_topology.fetch_topology adds the named parameter cached_version"
description: "Comparing the 3.0.3 and 3.0.4 Python distributions reveals a change to global_topology.fetch_topology. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/pymilvus/3.0.4/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 pymilvus 的 3.0.3 和 3.0.4 两份 Python 发行文件，global_topology.fetch_topology 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.0.3 with 3.0.4

Compare the signature of `pymilvus.client.global_topology.fetch_topology` in 3.0.3 and 3.0.4. Start with the arguments your application passes by name.

- New named parameters · `cached_version`, `on_topology_change`

## Inspect both wheels

The comparison uses `pymilvus-3.0.3-py3-none-any.whl` and `pymilvus-3.0.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pymilvus-3.0.3-py3-none-any.whl" "pymilvus.client.global_topology.fetch_topology"
python inspect_ai_wheel.py "pymilvus-3.0.4-py3-none-any.whl" "pymilvus.client.global_topology.fetch_topology"
```

[PyPI · 3.0.3 · 2026-11-10](https://pypi.org/project/pymilvus/3.0.3/#files) · [PyPI · 3.0.4 · 2026-11-30](https://pypi.org/project/pymilvus/3.0.4/#files)

## A regression check for your project

Take a working 3.0.3 call to `fetch_topology` and repeat it on 3.0.4 with the same arguments. Then pass `cached_version` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.4.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `cached_version` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `fetch_topology` use when you omit `cached_version` in 3.0.4? Which observable result would you compare with 3.0.3?

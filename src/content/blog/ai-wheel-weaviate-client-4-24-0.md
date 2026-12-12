---
title: "weaviate-client 4.24.0 · Permissions.backup adds the named parameter read"
description: "Comparing the 4.23.1 and 4.24.0 Python distributions reveals a change to Permissions.backup. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/weaviate-client/4.24.0/#files", "publisher": "weaviate-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 weaviate-client 的 4.23.1 和 4.24.0 两份 Python 发行文件，Permissions.backup 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.23.1 with 4.24.0

Compare the signature of `weaviate.rbac.models.Permissions.backup` in 4.23.1 and 4.24.0. Start with the arguments your application passes by name.

- New named parameters · `read`

## Inspect both wheels

The comparison uses `weaviate_client-4.23.1-py3-none-any.whl` and `weaviate_client-4.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "weaviate_client-4.23.1-py3-none-any.whl" "weaviate.rbac.models.Permissions.backup"
python inspect_ai_wheel.py "weaviate_client-4.24.0-py3-none-any.whl" "weaviate.rbac.models.Permissions.backup"
```

[PyPI · 4.23.1 · 2026-09-07](https://pypi.org/project/weaviate-client/4.23.1/#files) · [PyPI · 4.24.0 · 2026-10-21](https://pypi.org/project/weaviate-client/4.24.0/#files)

## A regression check for your project

Take a working 4.23.1 call to `backup` and repeat it on 4.24.0 with the same arguments. Then pass `read` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.24.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `read` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `backup` use when you omit `read` in 4.24.0? Which observable result would you compare with 4.23.1?

---
title: "qdrant-client 1.17.1 · version_check.get_server_version adds the named parameter timeout"
description: "Comparing the 1.17.0 and 1.17.1 Python distributions reveals a change to version_check.get_server_version. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-13", "source": "https://pypi.org/project/qdrant-client/1.17.1/#files", "publisher": "qdrant-client · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 qdrant-client 的 1.17.0 和 1.17.1 两份 Python 发行文件，version_check.get_server_version 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.17.0 with 1.17.1

Compare the signature of `qdrant_client.common.version_check.get_server_version` in 1.17.0 and 1.17.1. Start with the arguments your application passes by name.

- New named parameters · `timeout`
- New names without a default · `timeout`

## Inspect both wheels

The comparison uses `qdrant_client-1.17.0-py3-none-any.whl` and `qdrant_client-1.17.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "qdrant_client-1.17.0-py3-none-any.whl" "qdrant_client.common.version_check.get_server_version"
python inspect_ai_wheel.py "qdrant_client-1.17.1-py3-none-any.whl" "qdrant_client.common.version_check.get_server_version"
```

[PyPI · 1.17.0 · 2026-02-19](https://pypi.org/project/qdrant-client/1.17.0/#files) · [PyPI · 1.17.1 · 2026-03-13](https://pypi.org/project/qdrant-client/1.17.1/#files)

## A regression check for your project

Find a call to `get_server_version` in your tests that worked with 1.17.0. Bind its arguments against the 1.17.1 signature. Record where `timeout` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `timeout` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `timeout`? What should happen if it reaches `get_server_version` without that value?

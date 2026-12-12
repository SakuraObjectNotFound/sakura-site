---
title: "arize-phoenix-client 3.6.0 · Sessions.get_sessions_dataframe adds the named parameter filter"
description: "Comparing the 3.5.0 and 3.6.0 Python distributions reveals a change to Sessions.get_sessions_dataframe. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-30", "source": "https://pypi.org/project/arize-phoenix-client/3.6.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 3.5.0 和 3.6.0 两份 Python 发行文件，Sessions.get_sessions_dataframe 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.5.0 with 3.6.0

Compare the signature of `phoenix.client.resources.sessions.Sessions.get_sessions_dataframe` in 3.5.0 and 3.6.0. Start with the arguments your application passes by name.

- New named parameters · `filter`

## Inspect both wheels

The comparison uses `arize_phoenix_client-3.5.0-py3-none-any.whl` and `arize_phoenix_client-3.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.5.0-py3-none-any.whl" "phoenix.client.resources.sessions.Sessions.get_sessions_dataframe"
python inspect_ai_wheel.py "arize_phoenix_client-3.6.0-py3-none-any.whl" "phoenix.client.resources.sessions.Sessions.get_sessions_dataframe"
```

[PyPI · 3.5.0 · 2026-09-08](https://pypi.org/project/arize-phoenix-client/3.5.0/#files) · [PyPI · 3.6.0 · 2026-10-30](https://pypi.org/project/arize-phoenix-client/3.6.0/#files)

## A regression check for your project

Take a working 3.5.0 call to `get_sessions_dataframe` and repeat it on 3.6.0 with the same arguments. Then pass `filter` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.6.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `filter` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_sessions_dataframe` use when you omit `filter` in 3.6.0? Which observable result would you compare with 3.5.0?

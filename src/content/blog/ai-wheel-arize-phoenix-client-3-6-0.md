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
---

## What changed in the distributions

The definition of `phoenix.client.resources.sessions.Sessions.get_sessions_dataframe` shows the following differences.

- New named parameters · `filter`

## How to check the evidence

The comparison uses `arize_phoenix_client-3.5.0-py3-none-any.whl` and `arize_phoenix_client-3.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-3.5.0-py3-none-any.whl" "phoenix.client.resources.sessions.Sessions.get_sessions_dataframe"
python inspect_ai_wheel.py "arize_phoenix_client-3.6.0-py3-none-any.whl" "phoenix.client.resources.sessions.Sessions.get_sessions_dataframe"
```

[PyPI · 3.5.0 · 2026-09-08](https://pypi.org/project/arize-phoenix-client/3.5.0/#files) · [PyPI · 3.6.0 · 2026-10-30](https://pypi.org/project/arize-phoenix-client/3.6.0/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `filter` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?

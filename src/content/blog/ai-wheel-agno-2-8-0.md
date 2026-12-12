---
title: "agno 2.8.0 · GoogleCalendarTools.list_events adds the named parameter end_date"
description: "Comparing the 2.7.4 and 2.8.0 Python distributions reveals a change to GoogleCalendarTools.list_events. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/agno/2.8.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.7.4 和 2.8.0 两份 Python 发行文件，GoogleCalendarTools.list_events 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.7.4 with 2.8.0

Compare the signature of `agno.tools.google.calendar.GoogleCalendarTools.list_events` in 2.7.4 and 2.8.0. Start with the arguments your application passes by name.

- New named parameters · `end_date`, `page_token`

## Inspect both wheels

The comparison uses `agno-2.7.4-py3-none-any.whl` and `agno-2.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.7.4-py3-none-any.whl" "agno.tools.google.calendar.GoogleCalendarTools.list_events"
python inspect_ai_wheel.py "agno-2.8.0-py3-none-any.whl" "agno.tools.google.calendar.GoogleCalendarTools.list_events"
```

[PyPI · 2.7.4 · 2026-07-17](https://pypi.org/project/agno/2.7.4/#files) · [PyPI · 2.8.0 · 2026-07-20](https://pypi.org/project/agno/2.8.0/#files)

## A regression check for your project

Take a working 2.7.4 call to `list_events` and repeat it on 2.8.0 with the same arguments. Then pass `end_date` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.8.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `end_date` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `list_events` use when you omit `end_date` in 2.8.0? Which observable result would you compare with 2.7.4?

---
title: "agno 2.8.0 · GoogleCalendarTools.list_events adds the named parameter end_date"
description: "Compare GoogleCalendarTools.list_events in agno 2.7.4 and 2.8.0. The newer signature names end_date explicitly. Take a before-and-after photo of the parameter list. This name stands out."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/agno/2.8.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "从 agno 2.7.4 升到 2.8.0，end_date 出现在 GoogleCalendarTools.list_events 的显式形参里。给参数表拍张前后对比照，这个名字很抢镜。"
updatedDate: 2026-12-12
---

## Comparing 2.7.4 with 2.8.0

Compare the signature of `agno.tools.google.calendar.GoogleCalendarTools.list_events` in 2.7.4 and 2.8.0. Start with the arguments your application passes by name.

- New named parameters · `end_date`, `page_token`

## Inspect both wheels

The comparison uses `agno-2.7.4-py3-none-any.whl` and `agno-2.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "agno-2.7.4-py3-none-any.whl" "agno.tools.google.calendar.GoogleCalendarTools.list_events"
python inspect_ai_wheel.py "agno-2.8.0-py3-none-any.whl" "agno.tools.google.calendar.GoogleCalendarTools.list_events"
```

[PyPI · 2.7.4 · 2026-07-17](https://pypi.org/project/agno/2.7.4/#files) · [PyPI · 2.8.0 · 2026-07-20](https://pypi.org/project/agno/2.8.0/#files)

## A regression check for your project

Take a working 2.7.4 call to `list_events` and repeat it on 2.8.0 with the same arguments. Then pass `end_date` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.8.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

`agno.tools.google.calendar.GoogleCalendarTools.list_events` gained `end_date` with a default in 2.8.0. I would first replay the call used in 2.7.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `agno.tools.google.calendar.GoogleCalendarTools.list_events`? What test would tell you whether it still controls `end_date` after the move from 2.7.4 to 2.8.0?

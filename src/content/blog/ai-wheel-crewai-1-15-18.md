---
title: "crewai 1.15.18 · ConsoleFormatter.handle_mcp_connection_failed adds the named parameter status_code"
description: "Comparing the 1.15.17 and 1.15.18 Python distributions reveals a change to ConsoleFormatter.handle_mcp_connection_failed. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/crewai/1.15.18/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.15.17 和 1.15.18 两份 Python 发行文件，ConsoleFormatter.handle_mcp_connection_failed 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.15.17 with 1.15.18

Compare the signature of `crewai.events.utils.console_formatter.ConsoleFormatter.handle_mcp_connection_failed` in 1.15.17 and 1.15.18. Start with the arguments your application passes by name.

- New named parameters · `status_code`

## Inspect both wheels

The comparison uses `crewai-1.15.17-py3-none-any.whl` and `crewai-1.15.18-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.15.17-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_mcp_connection_failed"
python inspect_ai_wheel.py "crewai-1.15.18-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_mcp_connection_failed"
```

[PyPI · 1.15.17 · 2026-08-20](https://pypi.org/project/crewai/1.15.17/#files) · [PyPI · 1.15.18 · 2026-08-27](https://pypi.org/project/crewai/1.15.18/#files)

## A regression check for your project

Take a working 1.15.17 call to `handle_mcp_connection_failed` and repeat it on 1.15.18 with the same arguments. Then pass `status_code` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.18.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `status_code` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `handle_mcp_connection_failed` use when you omit `status_code` in 1.15.18? Which observable result would you compare with 1.15.17?

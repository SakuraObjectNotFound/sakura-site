---
title: "crewai 1.14.1 · handlers.is_call_handler_safe adds the named parameter state"
description: "Comparing the 1.13.0 and 1.14.1 Python distributions reveals a change to handlers.is_call_handler_safe. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/crewai/1.14.1/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.13.0 和 1.14.1 两份 Python 发行文件，handlers.is_call_handler_safe 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.13.0 with 1.14.1

Compare the signature of `crewai.events.utils.handlers.is_call_handler_safe` in 1.13.0 and 1.14.1. Start with the arguments your application passes by name.

- New named parameters · `state`

## Inspect both wheels

The comparison uses `crewai-1.13.0-py3-none-any.whl` and `crewai-1.14.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.13.0-py3-none-any.whl" "crewai.events.utils.handlers.is_call_handler_safe"
python inspect_ai_wheel.py "crewai-1.14.1-py3-none-any.whl" "crewai.events.utils.handlers.is_call_handler_safe"
```

[PyPI · 1.13.0 · 2026-04-02](https://pypi.org/project/crewai/1.13.0/#files) · [PyPI · 1.14.1 · 2026-04-08](https://pypi.org/project/crewai/1.14.1/#files)

## A regression check for your project

Take a working 1.13.0 call to `is_call_handler_safe` and repeat it on 1.14.1 with the same arguments. Then pass `state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.14.1.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `state` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `is_call_handler_safe` use when you omit `state` in 1.14.1? Which observable result would you compare with 1.13.0?

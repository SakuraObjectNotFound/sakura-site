---
title: "crewai 1.15.22 · utils.prompt_user_for_trace_viewing adds the named parameter sharing"
description: "Comparing the 1.15.21 and 1.15.22 Python distributions reveals a change to utils.prompt_user_for_trace_viewing. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/crewai/1.15.22/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.15.21 和 1.15.22 两份 Python 发行文件，utils.prompt_user_for_trace_viewing 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.15.21 with 1.15.22

Compare the signature of `crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing` in 1.15.21 and 1.15.22. Start with the arguments your application passes by name.

- New named parameters · `sharing`

## Inspect both wheels

The comparison uses `crewai-1.15.21-py3-none-any.whl` and `crewai-1.15.22-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.15.21-py3-none-any.whl" "crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing"
python inspect_ai_wheel.py "crewai-1.15.22-py3-none-any.whl" "crewai.events.listeners.tracing.utils.prompt_user_for_trace_viewing"
```

[PyPI · 1.15.21 · 2026-09-09](https://pypi.org/project/crewai/1.15.21/#files) · [PyPI · 1.15.22 · 2026-09-16](https://pypi.org/project/crewai/1.15.22/#files)

## A regression check for your project

Take a working 1.15.21 call to `prompt_user_for_trace_viewing` and repeat it on 1.15.22 with the same arguments. Then pass `sharing` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.22.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `sharing` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `prompt_user_for_trace_viewing` use when you omit `sharing` in 1.15.22? Which observable result would you compare with 1.15.21?

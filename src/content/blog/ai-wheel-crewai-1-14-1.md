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
---

## What changed in the distributions

The definition of `crewai.events.utils.handlers.is_call_handler_safe` shows the following differences.

- New named parameters · `state`

## How to check the evidence

The comparison uses `crewai-1.13.0-py3-none-any.whl` and `crewai-1.14.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.13.0-py3-none-any.whl" "crewai.events.utils.handlers.is_call_handler_safe"
python inspect_ai_wheel.py "crewai-1.14.1-py3-none-any.whl" "crewai.events.utils.handlers.is_call_handler_safe"
```

[PyPI · 1.13.0 · 2026-04-02](https://pypi.org/project/crewai/1.13.0/#files) · [PyPI · 1.14.1 · 2026-04-08](https://pypi.org/project/crewai/1.14.1/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `state` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

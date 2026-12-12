---
title: "agno 2.6.19 · router.agent_continue_response_streamer adds the named parameter input"
description: "Comparing the 2.6.18 and 2.6.19 Python distributions reveals a change to router.agent_continue_response_streamer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/agno/2.6.19/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 agno 的 2.6.18 和 2.6.19 两份 Python 发行文件，router.agent_continue_response_streamer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agno.os.routers.agents.router.agent_continue_response_streamer` shows the following differences.

- New named parameters · `input`, `continue_from`, `fork`, `regenerate`, `replace_original`, `additional_instructions`

## How to check the evidence

The comparison uses `agno-2.6.18-py3-none-any.whl` and `agno-2.6.19-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "agno-2.6.18-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
python inspect_ai_wheel.py "agno-2.6.19-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
```

[PyPI · 2.6.18 · 2026-06-18](https://pypi.org/project/agno/2.6.18/#files) · [PyPI · 2.6.19 · 2026-06-23](https://pypi.org/project/agno/2.6.19/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `input` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

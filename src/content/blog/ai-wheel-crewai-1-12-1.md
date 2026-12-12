---
title: "crewai 1.12.1 · Memory.remember adds the named parameter root_scope"
description: "Comparing the 1.11.1 and 1.12.1 Python distributions reveals a change to Memory.remember. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-26", "source": "https://pypi.org/project/crewai/1.12.1/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.11.1 和 1.12.1 两份 Python 发行文件，Memory.remember 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.11.1 with 1.12.1

Compare the signature of `crewai.memory.unified_memory.Memory.remember` in 1.11.1 and 1.12.1. Start with the arguments your application passes by name.

- New named parameters · `root_scope`

## Inspect both wheels

The comparison uses `crewai-1.11.1-py3-none-any.whl` and `crewai-1.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.11.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
python inspect_ai_wheel.py "crewai-1.12.1-py3-none-any.whl" "crewai.memory.unified_memory.Memory.remember"
```

[PyPI · 1.11.1 · 2026-03-23](https://pypi.org/project/crewai/1.11.1/#files) · [PyPI · 1.12.1 · 2026-03-26](https://pypi.org/project/crewai/1.12.1/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `root_scope` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `remember` use when you omit `root_scope` in 1.12.1? Which observable result would you compare with 1.11.1?

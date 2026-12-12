---
title: "crewai 1.8.0 · ConsoleFormatter.handle_knowledge_retrieval_completed adds the named parameter search_query"
description: "Comparing the 1.7.2 and 1.8.0 Python distributions reveals a change to ConsoleFormatter.handle_knowledge_retrieval_completed. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-08", "source": "https://pypi.org/project/crewai/1.8.0/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.7.2 和 1.8.0 两份 Python 发行文件，ConsoleFormatter.handle_knowledge_retrieval_completed 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed` shows the following differences.

- New named parameters · `search_query`
- Names found only in the earlier definition · `agent_branch`, `crew_tree`
- New names without a default · `search_query`
- Names formerly required in the definition · `agent_branch`, `crew_tree`

## How to check the evidence

The comparison uses `crewai-1.7.2-py3-none-any.whl` and `crewai-1.8.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.7.2-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
python inspect_ai_wheel.py "crewai-1.8.0-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_knowledge_retrieval_completed"
```

[PyPI · 1.7.2 · 2025-12-19](https://pypi.org/project/crewai/1.7.2/#files) · [PyPI · 1.8.0 · 2026-01-08](https://pypi.org/project/crewai/1.8.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `search_query` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

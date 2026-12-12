---
title: "strands-agents 1.45.0 · ContextOffloader.retrieve_offloaded_content adds the named parameter pattern"
description: "Comparing the 1.44.0 and 1.45.0 Python distributions reveals a change to ContextOffloader.retrieve_offloaded_content. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/strands-agents/1.45.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 strands-agents 的 1.44.0 和 1.45.0 两份 Python 发行文件，ContextOffloader.retrieve_offloaded_content 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content` shows the following differences.

- New named parameters · `pattern`, `line_range`, `context_lines`

## How to check the evidence

The comparison uses `strands_agents-1.44.0-py3-none-any.whl` and `strands_agents-1.45.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "strands_agents-1.44.0-py3-none-any.whl" "strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content"
python inspect_ai_wheel.py "strands_agents-1.45.0-py3-none-any.whl" "strands.vended_plugins.context_offloader.plugin.ContextOffloader.retrieve_offloaded_content"
```

[PyPI · 1.44.0 · 2026-06-16](https://pypi.org/project/strands-agents/1.44.0/#files) · [PyPI · 1.45.0 · 2026-06-25](https://pypi.org/project/strands-agents/1.45.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `pattern` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

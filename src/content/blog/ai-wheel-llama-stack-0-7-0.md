---
title: "llama-stack 0.7.0 · ToolGroupsRoutingTable.list_tools adds the named parameter request"
description: "Comparing the 0.6.1 and 0.7.0 Python distributions reveals a change to ToolGroupsRoutingTable.list_tools. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-01", "source": "https://pypi.org/project/llama-stack/0.7.0/#files", "publisher": "llama-stack · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 llama-stack 的 0.6.1 和 0.7.0 两份 Python 发行文件，ToolGroupsRoutingTable.list_tools 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `llama_stack.core.routing_tables.toolgroups.ToolGroupsRoutingTable.list_tools` shows the following differences.

- New named parameters · `request`
- Names found only in the earlier definition · `toolgroup_id`
- New names without a default · `request`

## How to check the evidence

The comparison uses `llama_stack-0.6.1-py3-none-any.whl` and `llama_stack-0.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "llama_stack-0.6.1-py3-none-any.whl" "llama_stack.core.routing_tables.toolgroups.ToolGroupsRoutingTable.list_tools"
python inspect_ai_wheel.py "llama_stack-0.7.0-py3-none-any.whl" "llama_stack.core.routing_tables.toolgroups.ToolGroupsRoutingTable.list_tools"
```

[PyPI · 0.6.1 · 2026-03-30](https://pypi.org/project/llama-stack/0.6.1/#files) · [PyPI · 0.7.0 · 2026-04-01](https://pypi.org/project/llama-stack/0.7.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

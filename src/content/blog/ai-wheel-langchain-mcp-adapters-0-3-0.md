---
title: "langchain-mcp-adapters 0.3.0 · tools.load_mcp_tools adds the named parameter handle_tool_errors"
description: "Comparing the 0.2.2 and 0.3.0 Python distributions reveals a change to tools.load_mcp_tools. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-10", "source": "https://pypi.org/project/langchain-mcp-adapters/0.3.0/#files", "publisher": "langchain-mcp-adapters · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-mcp-adapters 的 0.2.2 和 0.3.0 两份 Python 发行文件，tools.load_mcp_tools 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langchain_mcp_adapters.tools.load_mcp_tools` shows the following differences.

- New named parameters · `handle_tool_errors`

## How to check the evidence

The comparison uses `langchain_mcp_adapters-0.2.2-py3-none-any.whl` and `langchain_mcp_adapters-0.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_mcp_adapters-0.2.2-py3-none-any.whl" "langchain_mcp_adapters.tools.load_mcp_tools"
python inspect_ai_wheel.py "langchain_mcp_adapters-0.3.0-py3-none-any.whl" "langchain_mcp_adapters.tools.load_mcp_tools"
```

[PyPI · 0.2.2 · 2026-03-16](https://pypi.org/project/langchain-mcp-adapters/0.2.2/#files) · [PyPI · 0.3.0 · 2026-06-10](https://pypi.org/project/langchain-mcp-adapters/0.3.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `handle_tool_errors` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

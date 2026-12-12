---
title: "dspy 3.3.1 · mcp.convert_mcp_tool adds the named parameter result_mode"
description: "Comparing the 3.3.0 and 3.3.1 Python distributions reveals a change to mcp.convert_mcp_tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/dspy/3.3.1/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.3.0 和 3.3.1 两份 Python 发行文件，mcp.convert_mcp_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `dspy.utils.mcp.convert_mcp_tool` shows the following differences.

- New named parameters · `result_mode`

## How to check the evidence

The comparison uses `dspy-3.3.0-py3-none-any.whl` and `dspy-3.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.3.0-py3-none-any.whl" "dspy.utils.mcp.convert_mcp_tool"
python inspect_ai_wheel.py "dspy-3.3.1-py3-none-any.whl" "dspy.utils.mcp.convert_mcp_tool"
```

[PyPI · 3.3.0 · 2026-08-03](https://pypi.org/project/dspy/3.3.0/#files) · [PyPI · 3.3.1 · 2026-08-21](https://pypi.org/project/dspy/3.3.1/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `result_mode` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

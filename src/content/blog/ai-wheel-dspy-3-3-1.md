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
updatedDate: 2026-12-12
---

## Comparing 3.3.0 with 3.3.1

Compare the signature of `dspy.utils.mcp.convert_mcp_tool` in 3.3.0 and 3.3.1. Start with the arguments your application passes by name.

- New named parameters · `result_mode`

## Inspect both wheels

The comparison uses `dspy-3.3.0-py3-none-any.whl` and `dspy-3.3.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.3.0-py3-none-any.whl" "dspy.utils.mcp.convert_mcp_tool"
python inspect_ai_wheel.py "dspy-3.3.1-py3-none-any.whl" "dspy.utils.mcp.convert_mcp_tool"
```

[PyPI · 3.3.0 · 2026-08-03](https://pypi.org/project/dspy/3.3.0/#files) · [PyPI · 3.3.1 · 2026-08-21](https://pypi.org/project/dspy/3.3.1/#files)

## A regression check for your project

Take a working 3.3.0 call to `convert_mcp_tool` and repeat it on 3.3.1 with the same arguments. Then pass `result_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.3.1.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `result_mode` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `convert_mcp_tool` use when you omit `result_mode` in 3.3.1? Which observable result would you compare with 3.3.0?

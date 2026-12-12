---
title: "aisuite 0.2.0 · Tools.execute_tool adds the named parameter tool_policy"
description: "Comparing the 0.1.14 and 0.2.0 Python distributions reveals a change to Tools.execute_tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/aisuite/0.2.0/#files", "publisher": "aisuite · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 aisuite 的 0.1.14 和 0.2.0 两份 Python 发行文件，Tools.execute_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `aisuite.utils.tools.Tools.execute_tool` shows the following differences.

- New named parameters · `tool_policy`, `tool_policy_context`

## How to check the evidence

The comparison uses `aisuite-0.1.14-py3-none-any.whl` and `aisuite-0.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "aisuite-0.1.14-py3-none-any.whl" "aisuite.utils.tools.Tools.execute_tool"
python inspect_ai_wheel.py "aisuite-0.2.0-py3-none-any.whl" "aisuite.utils.tools.Tools.execute_tool"
```

[PyPI · 0.1.14 · 2025-11-25](https://pypi.org/project/aisuite/0.1.14/#files) · [PyPI · 0.2.0 · 2026-09-18](https://pypi.org/project/aisuite/0.2.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `tool_policy` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

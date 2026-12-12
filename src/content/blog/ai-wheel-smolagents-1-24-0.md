---
title: "smolagents 1.24.0 · local_python_executor.evaluate_python_code adds the named parameter timeout_seconds"
description: "Comparing the 1.23.0 and 1.24.0 Python distributions reveals a change to local_python_executor.evaluate_python_code. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-16", "source": "https://pypi.org/project/smolagents/1.24.0/#files", "publisher": "smolagents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 smolagents 的 1.23.0 和 1.24.0 两份 Python 发行文件，local_python_executor.evaluate_python_code 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `smolagents.local_python_executor.evaluate_python_code` shows the following differences.

- New named parameters · `timeout_seconds`

## How to check the evidence

The comparison uses `smolagents-1.23.0-py3-none-any.whl` and `smolagents-1.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "smolagents-1.23.0-py3-none-any.whl" "smolagents.local_python_executor.evaluate_python_code"
python inspect_ai_wheel.py "smolagents-1.24.0-py3-none-any.whl" "smolagents.local_python_executor.evaluate_python_code"
```

[PyPI · 1.23.0 · 2025-11-17](https://pypi.org/project/smolagents/1.23.0/#files) · [PyPI · 1.24.0 · 2026-01-16](https://pypi.org/project/smolagents/1.24.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `timeout_seconds` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

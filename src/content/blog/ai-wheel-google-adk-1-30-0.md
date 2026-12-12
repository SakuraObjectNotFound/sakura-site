---
title: "google-adk 1.30.0 · AgentRegistry.get_mcp_toolset adds the named parameter continue_uri"
description: "Comparing the 1.29.0 and 1.30.0 Python distributions reveals a change to AgentRegistry.get_mcp_toolset. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-13", "source": "https://pypi.org/project/google-adk/1.30.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.29.0 和 1.30.0 两份 Python 发行文件，AgentRegistry.get_mcp_toolset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `google.adk.integrations.agent_registry.agent_registry.AgentRegistry.get_mcp_toolset` shows the following differences.

- New named parameters · `continue_uri`

## How to check the evidence

The comparison uses `google_adk-1.29.0-py3-none-any.whl` and `google_adk-1.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.29.0-py3-none-any.whl" "google.adk.integrations.agent_registry.agent_registry.AgentRegistry.get_mcp_toolset"
python inspect_ai_wheel.py "google_adk-1.30.0-py3-none-any.whl" "google.adk.integrations.agent_registry.agent_registry.AgentRegistry.get_mcp_toolset"
```

[PyPI · 1.29.0 · 2026-04-09](https://pypi.org/project/google-adk/1.29.0/#files) · [PyPI · 1.30.0 · 2026-04-13](https://pypi.org/project/google-adk/1.30.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `continue_uri` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

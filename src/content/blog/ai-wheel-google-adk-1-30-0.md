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
updatedDate: 2026-12-12
---

## Comparing 1.29.0 with 1.30.0

Compare the signature of `google.adk.integrations.agent_registry.agent_registry.AgentRegistry.get_mcp_toolset` in 1.29.0 and 1.30.0. Start with the arguments your application passes by name.

- New named parameters · `continue_uri`

## Inspect both wheels

The comparison uses `google_adk-1.29.0-py3-none-any.whl` and `google_adk-1.30.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.29.0-py3-none-any.whl" "google.adk.integrations.agent_registry.agent_registry.AgentRegistry.get_mcp_toolset"
python inspect_ai_wheel.py "google_adk-1.30.0-py3-none-any.whl" "google.adk.integrations.agent_registry.agent_registry.AgentRegistry.get_mcp_toolset"
```

[PyPI · 1.29.0 · 2026-04-09](https://pypi.org/project/google-adk/1.29.0/#files) · [PyPI · 1.30.0 · 2026-04-13](https://pypi.org/project/google-adk/1.30.0/#files)

## A regression check for your project

Take a working 1.29.0 call to `get_mcp_toolset` and repeat it on 1.30.0 with the same arguments. Then pass `continue_uri` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.30.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `continue_uri` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_mcp_toolset` use when you omit `continue_uri` in 1.30.0? Which observable result would you compare with 1.29.0?

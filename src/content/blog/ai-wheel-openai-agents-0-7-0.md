---
title: "openai-agents 0.7.0 · MCPServerManager.reconnect appears in the wheel"
description: "A comparison of openai-agents 0.6.9 and 0.7.0 locates a change at MCPServerManager.reconnect. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-23", "source": "https://pypi.org/project/openai-agents/0.7.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 openai-agents 0.6.9 与 0.7.0 的 Python 源文件，本次记录定位到 MCPServerManager.reconnect。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.6.9 with 0.7.0

The inspected source contains a definition for `agents.mcp.manager.MCPServerManager.reconnect` in 0.7.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `failed_only`

## Inspect both wheels

The comparison uses `openai_agents-0.6.9-py3-none-any.whl` and `openai_agents-0.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "openai_agents-0.6.9-py3-none-any.whl" "agents.mcp.manager.MCPServerManager.reconnect"
python inspect_ai_wheel.py "openai_agents-0.7.0-py3-none-any.whl" "agents.mcp.manager.MCPServerManager.reconnect"
```

[PyPI · 0.6.9 · 2026-01-20](https://pypi.org/project/openai-agents/0.6.9/#files) · [PyPI · 0.7.0 · 2026-01-23](https://pypi.org/project/openai-agents/0.7.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `reconnect`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-01/)

## Reflections

The 0.7.0 source contains an async definition for `agents.mcp.manager.MCPServerManager.reconnect`. The scan found none at that path in 0.6.9. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 0.6.9 and 0.7.0, where should it check whether `reconnect` is available?

---
title: "pydantic-ai-slim 1.74.0 · MCPServer.get_instructions appears in the wheel"
description: "Before blaming autocomplete, see which release your editor opened. pydantic-ai-slim 1.74.0 defines MCPServer.get_instructions. The same path in 1.73.0 has no matching definition."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/pydantic-ai-slim/1.74.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "别急着怪编辑器没补全，先看它打开的是哪一版。pydantic-ai-slim 1.73.0 → 1.74.0，新版源码里找到了 MCPServer.get_instructions，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.73.0 with 1.74.0

The inspected source contains a definition for `pydantic_ai.mcp.MCPServer.get_instructions` in 1.74.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `ctx`

Parameters with no declared default include `ctx`.

## Inspect both wheels

The comparison uses `pydantic_ai_slim-1.73.0-py3-none-any.whl` and `pydantic_ai_slim-1.74.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.73.0-py3-none-any.whl" "pydantic_ai.mcp.MCPServer.get_instructions"
python inspect_ai_wheel.py "pydantic_ai_slim-1.74.0-py3-none-any.whl" "pydantic_ai.mcp.MCPServer.get_instructions"
```

[PyPI · 1.73.0 · 2026-03-27](https://pypi.org/project/pydantic-ai-slim/1.73.0/#files) · [PyPI · 1.74.0 · 2026-03-31](https://pypi.org/project/pydantic-ai-slim/1.74.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `get_instructions`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

The 1.74.0 source contains an async definition for `pydantic_ai.mcp.MCPServer.get_instructions`. The scan found none at that path in 1.73.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.73.0 and 1.74.0, where should it check whether `get_instructions` is available?

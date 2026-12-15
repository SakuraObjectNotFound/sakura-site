---
title: "langchain 1.3.14 · ToolErrorMiddleware.wrap_tool_call appears in the wheel"
description: "Before blaming autocomplete, see which release your editor opened. langchain 1.3.14 defines ToolErrorMiddleware.wrap_tool_call. The same path in 1.3.13 has no matching definition."
pubDate: 2026-07-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-16", "source": "https://pypi.org/project/langchain/1.3.14/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "别急着怪编辑器没补全，先看它打开的是哪一版。langchain 1.3.13 → 1.3.14，新版源码里找到了 ToolErrorMiddleware.wrap_tool_call，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.3.13 with 1.3.14

The inspected source contains a definition for `langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call` in 1.3.14. The corresponding path in the other wheel has no matching definition.

Named parameters: `request`, `handler`

Parameters with no declared default include `request`, `handler`.

## Inspect both wheels

The comparison uses `langchain-1.3.13-py3-none-any.whl` and `langchain-1.3.14-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langchain-1.3.13-py3-none-any.whl" "langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call"
python inspect_ai_wheel.py "langchain-1.3.14-py3-none-any.whl" "langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call"
```

[PyPI · 1.3.13 · 2026-07-10](https://pypi.org/project/langchain/1.3.13/#files) · [PyPI · 1.3.14 · 2026-07-16](https://pypi.org/project/langchain/1.3.14/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `wrap_tool_call`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-07/)

## Reflections

The 1.3.14 source contains a synchronous definition for `langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call`. The scan found none at that path in 1.3.13. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.3.13 and 1.3.14, where should it check whether `wrap_tool_call` is available?

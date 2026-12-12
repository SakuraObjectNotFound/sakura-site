---
title: "langchain 1.6.0 · ToolSearchMiddleware.prepare_request appears in the wheel"
description: "A comparison of langchain 1.5.3 and 1.6.0 locates a change at ToolSearchMiddleware.prepare_request. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/langchain/1.6.0/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain 1.5.3 与 1.6.0 的 Python 源文件，本次记录定位到 ToolSearchMiddleware.prepare_request。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.5.3 with 1.6.0

The inspected source contains a definition for `langchain.agents.middleware.tool_search.ToolSearchMiddleware.prepare_request` in 1.6.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `request`, `catalog`

Parameters with no declared default include `request`, `catalog`.

## Inspect both wheels

The comparison uses `langchain-1.5.3-py3-none-any.whl` and `langchain-1.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain-1.5.3-py3-none-any.whl" "langchain.agents.middleware.tool_search.ToolSearchMiddleware.prepare_request"
python inspect_ai_wheel.py "langchain-1.6.0-py3-none-any.whl" "langchain.agents.middleware.tool_search.ToolSearchMiddleware.prepare_request"
```

[PyPI · 1.5.3 · 2026-12-09](https://pypi.org/project/langchain/1.5.3/#files) · [PyPI · 1.6.0 · 2026-12-10](https://pypi.org/project/langchain/1.6.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `prepare_request`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `prepare_request` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.5.3 and 1.6.0, where should it check whether `prepare_request` is available?

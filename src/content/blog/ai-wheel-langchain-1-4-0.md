---
title: "langchain 1.4.0 · MCPAdapter.list_tools appears in the wheel"
description: "A comparison of langchain 1.3.18 and 1.4.0 locates a change at MCPAdapter.list_tools. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-09-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-03", "source": "https://pypi.org/project/langchain/1.4.0/#files", "publisher": "langchain · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langchain 1.3.18 与 1.4.0 的 Python 源文件，本次记录定位到 MCPAdapter.list_tools。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.3.18 with 1.4.0

The inspected source contains a definition for `langchain.mcp.adapter.MCPAdapter.list_tools` in 1.4.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `cache_mode`

## Inspect both wheels

The comparison uses `langchain-1.3.18-py3-none-any.whl` and `langchain-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain-1.3.18-py3-none-any.whl" "langchain.mcp.adapter.MCPAdapter.list_tools"
python inspect_ai_wheel.py "langchain-1.4.0-py3-none-any.whl" "langchain.mcp.adapter.MCPAdapter.list_tools"
```

[PyPI · 1.3.18 · 2026-08-27](https://pypi.org/project/langchain/1.3.18/#files) · [PyPI · 1.4.0 · 2026-09-03](https://pypi.org/project/langchain/1.4.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `list_tools`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would look up references to `list_tools` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.3.18 and 1.4.0, where should it check whether `list_tools` is available?

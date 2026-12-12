---
title: "langgraph-prebuilt 1.1.0 · ToolRuntime.emit_output_delta appears in the wheel"
description: "A comparison of langgraph-prebuilt 1.0.13 and 1.1.0 locates a change at ToolRuntime.emit_output_delta. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/langgraph-prebuilt/1.1.0/#files", "publisher": "langgraph-prebuilt · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 langgraph-prebuilt 1.0.13 与 1.1.0 的 Python 源文件，本次记录定位到 ToolRuntime.emit_output_delta。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.0.13 with 1.1.0

The inspected source contains a definition for `langgraph.prebuilt.tool_node.ToolRuntime.emit_output_delta` in 1.1.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `delta`

Parameters with no declared default include `delta`.

## Inspect both wheels

The comparison uses `langgraph_prebuilt-1.0.13-py3-none-any.whl` and `langgraph_prebuilt-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langgraph_prebuilt-1.0.13-py3-none-any.whl" "langgraph.prebuilt.tool_node.ToolRuntime.emit_output_delta"
python inspect_ai_wheel.py "langgraph_prebuilt-1.1.0-py3-none-any.whl" "langgraph.prebuilt.tool_node.ToolRuntime.emit_output_delta"
```

[PyPI · 1.0.13 · 2026-04-30](https://pypi.org/project/langgraph-prebuilt/1.0.13/#files) · [PyPI · 1.1.0 · 2026-05-12](https://pypi.org/project/langgraph-prebuilt/1.1.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `emit_output_delta`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would look up references to `emit_output_delta` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.0.13 and 1.1.0, where should it check whether `emit_output_delta` is available?

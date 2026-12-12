---
title: "pydantic-graph 2.0.0 · Graph.run_sync appears in the wheel"
description: "A comparison of pydantic-graph 1.107.0 and 2.0.0 locates a change at Graph.run_sync. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/pydantic-graph/2.0.0/#files", "publisher": "pydantic-graph · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 pydantic-graph 1.107.0 与 2.0.0 的 Python 源文件，本次记录定位到 Graph.run_sync。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.107.0 with 2.0.0

The inspected source contains a definition for `pydantic_graph.graph_builder.Graph.run_sync` in 2.0.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `state`, `deps`, `inputs`, `span`, `infer_name`

## Inspect both wheels

The comparison uses `pydantic_graph-1.107.0-py3-none-any.whl` and `pydantic_graph-2.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_graph-1.107.0-py3-none-any.whl" "pydantic_graph.graph_builder.Graph.run_sync"
python inspect_ai_wheel.py "pydantic_graph-2.0.0-py3-none-any.whl" "pydantic_graph.graph_builder.Graph.run_sync"
```

[PyPI · 1.107.0 · 2026-06-10](https://pypi.org/project/pydantic-graph/1.107.0/#files) · [PyPI · 2.0.0 · 2026-06-23](https://pypi.org/project/pydantic-graph/2.0.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `run_sync`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `run_sync` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.107.0 and 2.0.0, where should it check whether `run_sync` is available?

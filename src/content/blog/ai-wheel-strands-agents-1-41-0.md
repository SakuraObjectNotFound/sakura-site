---
title: "strands-agents 1.41.0 · Graph.add_hook appears in the wheel"
description: "A comparison of strands-agents 1.40.0 and 1.41.0 locates a change at Graph.add_hook. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/strands-agents/1.41.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 strands-agents 1.40.0 与 1.41.0 的 Python 源文件，本次记录定位到 Graph.add_hook。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.40.0 with 1.41.0

The inspected source contains a definition for `strands.multiagent.graph.Graph.add_hook` in 1.41.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `callback`, `event_type`

Parameters with no declared default include `callback`.

## Inspect both wheels

The comparison uses `strands_agents-1.40.0-py3-none-any.whl` and `strands_agents-1.41.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "strands_agents-1.40.0-py3-none-any.whl" "strands.multiagent.graph.Graph.add_hook"
python inspect_ai_wheel.py "strands_agents-1.41.0-py3-none-any.whl" "strands.multiagent.graph.Graph.add_hook"
```

[PyPI · 1.40.0 · 2026-05-14](https://pypi.org/project/strands-agents/1.40.0/#files) · [PyPI · 1.41.0 · 2026-05-21](https://pypi.org/project/strands-agents/1.41.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `add_hook`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-05/)

## Reflections

The 1.41.0 source contains a synchronous definition for `strands.multiagent.graph.Graph.add_hook`. The scan found none at that path in 1.40.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.40.0 and 1.41.0, where should it check whether `add_hook` is available?

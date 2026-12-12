---
title: "atomic-agents 2.7.5 · AtomicAgent.add_tool_result appears in the wheel"
description: "A comparison of atomic-agents 2.7.4 and 2.7.5 locates a change at AtomicAgent.add_tool_result. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/atomic-agents/2.7.5/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.7.4 与 2.7.5 的 Python 源文件，本次记录定位到 AtomicAgent.add_tool_result。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 2.7.4 with 2.7.5

The inspected source contains a definition for `atomic_agents.agents.atomic_agent.AtomicAgent.add_tool_result` in 2.7.5. The corresponding path in the other wheel has no matching definition.

Named parameters: `content`

Parameters with no declared default include `content`.

## Inspect both wheels

The comparison uses `atomic_agents-2.7.4-py3-none-any.whl` and `atomic_agents-2.7.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "atomic_agents-2.7.4-py3-none-any.whl" "atomic_agents.agents.atomic_agent.AtomicAgent.add_tool_result"
python inspect_ai_wheel.py "atomic_agents-2.7.5-py3-none-any.whl" "atomic_agents.agents.atomic_agent.AtomicAgent.add_tool_result"
```

[PyPI · 2.7.4 · 2026-03-23](https://pypi.org/project/atomic-agents/2.7.4/#files) · [PyPI · 2.7.5 · 2026-03-31](https://pypi.org/project/atomic-agents/2.7.5/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `add_tool_result`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would look up references to `add_tool_result` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 2.7.4 and 2.7.5, where should it check whether `add_tool_result` is available?

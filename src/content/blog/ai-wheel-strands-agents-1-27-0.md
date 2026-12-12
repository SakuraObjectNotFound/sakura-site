---
title: "strands-agents 1.27.0 · Agent.add_hook appears in the wheel"
description: "A comparison of strands-agents 1.26.0 and 1.27.0 locates a change at Agent.add_hook. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/strands-agents/1.27.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 strands-agents 1.26.0 与 1.27.0 的 Python 源文件，本次记录定位到 Agent.add_hook。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `strands.agent.agent.Agent.add_hook` in 1.27.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `callback`, `event_type`

Parameters with no declared default include `callback`.

## How to check the evidence

The comparison uses `strands_agents-1.26.0-py3-none-any.whl` and `strands_agents-1.27.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "strands_agents-1.26.0-py3-none-any.whl" "strands.agent.agent.Agent.add_hook"
python inspect_ai_wheel.py "strands_agents-1.27.0-py3-none-any.whl" "strands.agent.agent.Agent.add_hook"
```

[PyPI · 1.26.0 · 2026-02-11](https://pypi.org/project/strands-agents/1.26.0/#files) · [PyPI · 1.27.0 · 2026-02-19](https://pypi.org/project/strands-agents/1.27.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would look up references to `add_hook` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

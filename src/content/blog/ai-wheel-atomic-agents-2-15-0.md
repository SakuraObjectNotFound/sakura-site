---
title: "atomic-agents 2.15.0 · llm_attempt_spans.register_client appears in the wheel"
description: "A comparison of atomic-agents 2.14.0 and 2.15.0 locates a change at llm_attempt_spans.register_client. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/atomic-agents/2.15.0/#files", "publisher": "atomic-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "逐项比对 atomic-agents 2.14.0 与 2.15.0 的 Python 源文件，本次记录定位到 llm_attempt_spans.register_client。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `atomic_agents.observability.llm_attempt_spans.register_client` in 2.15.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `client`

Parameters with no declared default include `client`.

## How to check the evidence

The comparison uses `atomic_agents-2.14.0-py3-none-any.whl` and `atomic_agents-2.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "atomic_agents-2.14.0-py3-none-any.whl" "atomic_agents.observability.llm_attempt_spans.register_client"
python inspect_ai_wheel.py "atomic_agents-2.15.0-py3-none-any.whl" "atomic_agents.observability.llm_attempt_spans.register_client"
```

[PyPI · 2.14.0 · 2026-10-20](https://pypi.org/project/atomic-agents/2.14.0/#files) · [PyPI · 2.15.0 · 2026-10-21](https://pypi.org/project/atomic-agents/2.15.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would look up references to `register_client` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

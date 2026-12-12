---
title: "openai-agents 0.25.0 · turn_preparation.get_model_settings adds the named parameter model"
description: "Comparing the 0.24.0 and 0.25.0 Python distributions reveals a change to turn_preparation.get_model_settings. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-18", "source": "https://pypi.org/project/openai-agents/0.25.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.24.0 和 0.25.0 两份 Python 发行文件，turn_preparation.get_model_settings 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agents.run_internal.turn_preparation.get_model_settings` shows the following differences.

- New named parameters · `model`, `prepared_overrides`, `prompt`, `has_tools`
- New names without a default · `model`

## How to check the evidence

The comparison uses `openai_agents-0.24.0-py3-none-any.whl` and `openai_agents-0.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
python inspect_ai_wheel.py "openai_agents-0.25.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
```

[PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files) · [PyPI · 0.25.0 · 2026-11-18](https://pypi.org/project/openai-agents/0.25.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

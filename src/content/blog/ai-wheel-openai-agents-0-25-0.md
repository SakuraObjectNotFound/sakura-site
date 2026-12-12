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
updatedDate: 2026-12-12
---

## Comparing 0.24.0 with 0.25.0

Compare the signature of `agents.run_internal.turn_preparation.get_model_settings` in 0.24.0 and 0.25.0. Start with the arguments your application passes by name.

- New named parameters · `model`, `prepared_overrides`, `prompt`, `has_tools`
- New names without a default · `model`

## Inspect both wheels

The comparison uses `openai_agents-0.24.0-py3-none-any.whl` and `openai_agents-0.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
python inspect_ai_wheel.py "openai_agents-0.25.0-py3-none-any.whl" "agents.run_internal.turn_preparation.get_model_settings"
```

[PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files) · [PyPI · 0.25.0 · 2026-11-18](https://pypi.org/project/openai-agents/0.25.0/#files)

## A regression check for your project

Find a call to `get_model_settings` in your tests that worked with 0.24.0. Bind its arguments against the 0.25.0 signature. Record where `model` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `model`? What should happen if it reaches `get_model_settings` without that value?

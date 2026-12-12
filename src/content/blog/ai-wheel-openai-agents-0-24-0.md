---
title: "openai-agents 0.24.0 · session_persistence.save_resumed_turn_items adds the named parameter held_write"
description: "Comparing the 0.23.1 and 0.24.0 Python distributions reveals a change to session_persistence.save_resumed_turn_items. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/openai-agents/0.24.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.23.1 和 0.24.0 两份 Python 发行文件，session_persistence.save_resumed_turn_items 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `agents.run_internal.session_persistence.save_resumed_turn_items` shows the following differences.

- New named parameters · `held_write`, `claim_held`, `handoff_input_filtered`, `filtered_context_items`

## How to check the evidence

The comparison uses `openai_agents-0.23.1-py3-none-any.whl` and `openai_agents-0.24.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.23.1-py3-none-any.whl" "agents.run_internal.session_persistence.save_resumed_turn_items"
python inspect_ai_wheel.py "openai_agents-0.24.0-py3-none-any.whl" "agents.run_internal.session_persistence.save_resumed_turn_items"
```

[PyPI · 0.23.1 · 2026-10-02](https://pypi.org/project/openai-agents/0.23.1/#files) · [PyPI · 0.24.0 · 2026-10-15](https://pypi.org/project/openai-agents/0.24.0/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `held_write` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

---
title: "haystack-ai 2.25.0 · Agent.run adds the named parameter user_prompt"
description: "Comparing the 2.24.1 and 2.25.0 Python distributions reveals a change to Agent.run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/haystack-ai/2.25.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 2.24.1 和 2.25.0 两份 Python 发行文件，Agent.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `haystack.components.agents.agent.Agent.run` shows the following differences.

- New named parameters · `user_prompt`
- Names formerly required in the definition · `messages`

## How to check the evidence

The comparison uses `haystack_ai-2.24.1-py3-none-any.whl` and `haystack_ai-2.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.24.1-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.25.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.24.1 · 2026-02-12](https://pypi.org/project/haystack-ai/2.24.1/#files) · [PyPI · 2.25.0 · 2026-02-26](https://pypi.org/project/haystack-ai/2.25.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `user_prompt` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

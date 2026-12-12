---
title: "haystack-ai 2.28.0 · Agent.run now requires messages"
description: "Comparing the 2.27.0 and 2.28.0 Python distributions reveals a change to Agent.run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-20", "source": "https://pypi.org/project/haystack-ai/2.28.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 2.27.0 和 2.28.0 两份 Python 发行文件，Agent.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.27.0 with 2.28.0

Compare the signature of `haystack.components.agents.agent.Agent.run` in 2.27.0 and 2.28.0. Start with the arguments your application passes by name.

- New names without a default · `messages`

## Inspect both wheels

The comparison uses `haystack_ai-2.27.0-py3-none-any.whl` and `haystack_ai-2.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.27.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.28.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.27.0 · 2026-04-01](https://pypi.org/project/haystack-ai/2.27.0/#files) · [PyPI · 2.28.0 · 2026-04-20](https://pypi.org/project/haystack-ai/2.28.0/#files)

## A regression check for your project

Find a call to `run` in your tests that worked with 2.27.0. Bind its arguments against the 2.28.0 signature. Record where `messages` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `messages` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `messages`? What should happen if it reaches `run` without that value?

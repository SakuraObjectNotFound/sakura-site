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
updatedDate: 2026-12-12
---

## Comparing 2.24.1 with 2.25.0

Compare the signature of `haystack.components.agents.agent.Agent.run` in 2.24.1 and 2.25.0. Start with the arguments your application passes by name.

- New named parameters · `user_prompt`
- Names formerly required in the definition · `messages`

## Inspect both wheels

The comparison uses `haystack_ai-2.24.1-py3-none-any.whl` and `haystack_ai-2.25.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.24.1-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
python inspect_ai_wheel.py "haystack_ai-2.25.0-py3-none-any.whl" "haystack.components.agents.agent.Agent.run"
```

[PyPI · 2.24.1 · 2026-02-12](https://pypi.org/project/haystack-ai/2.24.1/#files) · [PyPI · 2.25.0 · 2026-02-26](https://pypi.org/project/haystack-ai/2.25.0/#files)

## A regression check for your project

Take a working 2.24.1 call to `run` and repeat it on 2.25.0 with the same arguments. Then pass `user_prompt` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.25.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `user_prompt` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `run` use when you omit `user_prompt` in 2.25.0? Which observable result would you compare with 2.24.1?

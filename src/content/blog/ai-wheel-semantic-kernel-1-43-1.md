---
title: "semantic-kernel 1.43.1 · AgentThreadActions.invoke_stream adds the named parameter function_choice_behavior"
description: "Comparing the 1.43.0 and 1.43.1 Python distributions reveals a change to AgentThreadActions.invoke_stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-17", "source": "https://pypi.org/project/semantic-kernel/1.43.1/#files", "publisher": "semantic-kernel · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 semantic-kernel 的 1.43.0 和 1.43.1 两份 Python 发行文件，AgentThreadActions.invoke_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.43.0 with 1.43.1

Compare the signature of `semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream` in 1.43.0 and 1.43.1. Start with the arguments your application passes by name.

- New named parameters · `function_choice_behavior`

## Inspect both wheels

The comparison uses `semantic_kernel-1.43.0-py3-none-any.whl` and `semantic_kernel-1.43.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "semantic_kernel-1.43.0-py3-none-any.whl" "semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream"
python inspect_ai_wheel.py "semantic_kernel-1.43.1-py3-none-any.whl" "semantic_kernel.agents.azure_ai.agent_thread_actions.AgentThreadActions.invoke_stream"
```

[PyPI · 1.43.0 · 2026-06-03](https://pypi.org/project/semantic-kernel/1.43.0/#files) · [PyPI · 1.43.1 · 2026-06-17](https://pypi.org/project/semantic-kernel/1.43.1/#files)

## A regression check for your project

Take a working 1.43.0 call to `invoke_stream` and repeat it on 1.43.1 with the same arguments. Then pass `function_choice_behavior` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.43.1.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `function_choice_behavior` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `invoke_stream` use when you omit `function_choice_behavior` in 1.43.1? Which observable result would you compare with 1.43.0?

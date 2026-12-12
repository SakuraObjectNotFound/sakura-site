---
title: "openai-agents 0.13.0 · Converter.items_to_messages adds the named parameter base_url"
description: "Comparing the 0.12.5 and 0.13.0 Python distributions reveals a change to Converter.items_to_messages. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-23", "source": "https://pypi.org/project/openai-agents/0.13.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 openai-agents 的 0.12.5 和 0.13.0 两份 Python 发行文件，Converter.items_to_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.5 with 0.13.0

Compare the signature of `agents.models.chatcmpl_converter.Converter.items_to_messages` in 0.12.5 and 0.13.0. Start with the arguments your application passes by name.

- New named parameters · `base_url`, `should_replay_reasoning_content`

## Inspect both wheels

The comparison uses `openai_agents-0.12.5-py3-none-any.whl` and `openai_agents-0.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openai_agents-0.12.5-py3-none-any.whl" "agents.models.chatcmpl_converter.Converter.items_to_messages"
python inspect_ai_wheel.py "openai_agents-0.13.0-py3-none-any.whl" "agents.models.chatcmpl_converter.Converter.items_to_messages"
```

[PyPI · 0.12.5 · 2026-03-19](https://pypi.org/project/openai-agents/0.12.5/#files) · [PyPI · 0.13.0 · 2026-03-23](https://pypi.org/project/openai-agents/0.13.0/#files)

## A regression check for your project

Take a working 0.12.5 call to `items_to_messages` and repeat it on 0.13.0 with the same arguments. Then pass `base_url` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.13.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `base_url` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `items_to_messages` use when you omit `base_url` in 0.13.0? Which observable result would you compare with 0.12.5?

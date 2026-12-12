---
title: "langchain-core 1.4.0 · utils.convert_to_openai_messages adds the named parameter pass_through_unknown_blocks"
description: "Comparing the 0.3.86 and 1.4.0 Python distributions reveals a change to utils.convert_to_openai_messages. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://pypi.org/project/langchain-core/1.4.0/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 的 0.3.86 和 1.4.0 两份 Python 发行文件，utils.convert_to_openai_messages 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langchain_core.messages.utils.convert_to_openai_messages` shows the following differences.

- New named parameters · `pass_through_unknown_blocks`

## How to check the evidence

The comparison uses `langchain_core-0.3.86-py3-none-any.whl` and `langchain_core-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.86-py3-none-any.whl" "langchain_core.messages.utils.convert_to_openai_messages"
python inspect_ai_wheel.py "langchain_core-1.4.0-py3-none-any.whl" "langchain_core.messages.utils.convert_to_openai_messages"
```

[PyPI · 0.3.86 · 2026-05-07](https://pypi.org/project/langchain-core/0.3.86/#files) · [PyPI · 1.4.0 · 2026-05-11](https://pypi.org/project/langchain-core/1.4.0/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `pass_through_unknown_blocks` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

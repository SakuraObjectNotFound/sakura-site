---
title: "haystack-ai 2.29.0 · LLM.run drops the named parameter messages"
description: "Comparing the 2.28.0 and 2.29.0 Python distributions reveals a change to LLM.run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-12", "source": "https://pypi.org/project/haystack-ai/2.29.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 2.28.0 和 2.29.0 两份 Python 发行文件，LLM.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.28.0 with 2.29.0

Compare the signature of `haystack.components.generators.chat.llm.LLM.run` in 2.28.0 and 2.29.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `messages`

## Inspect both wheels

The comparison uses `haystack_ai-2.28.0-py3-none-any.whl` and `haystack_ai-2.29.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.28.0-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
python inspect_ai_wheel.py "haystack_ai-2.29.0-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
```

[PyPI · 2.28.0 · 2026-04-20](https://pypi.org/project/haystack-ai/2.28.0/#files) · [PyPI · 2.29.0 · 2026-05-12](https://pypi.org/project/haystack-ai/2.29.0/#files)

## A regression check for your project

Search your call sites for `messages`. Trace one value through the wrapper down to `run`. Test the call with the same input on 2.28.0 and 2.29.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `messages` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `messages` go when you replay a call to `run` against 2.29.0? Check the wrapper as well as the function signature.

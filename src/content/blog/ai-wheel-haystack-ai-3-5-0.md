---
title: "haystack-ai 3.5.0 · LLM.run drops the named parameter system_prompt"
description: "Comparing the 2.31.1 and 3.5.0 Python distributions reveals a change to LLM.run. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/haystack-ai/3.5.0/#files", "publisher": "haystack-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 haystack-ai 的 2.31.1 和 3.5.0 两份 Python 发行文件，LLM.run 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.31.1 with 3.5.0

Compare the signature of `haystack.components.generators.chat.llm.LLM.run` in 2.31.1 and 3.5.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `system_prompt`, `user_prompt`

## Inspect both wheels

The comparison uses `haystack_ai-2.31.1-py3-none-any.whl` and `haystack_ai-3.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "haystack_ai-2.31.1-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
python inspect_ai_wheel.py "haystack_ai-3.5.0-py3-none-any.whl" "haystack.components.generators.chat.llm.LLM.run"
```

[PyPI · 2.31.1 · 2026-11-03](https://pypi.org/project/haystack-ai/2.31.1/#files) · [PyPI · 3.5.0 · 2026-11-10](https://pypi.org/project/haystack-ai/3.5.0/#files)

## A regression check for your project

Search your call sites for `system_prompt`. Trace one value through the wrapper down to `run`. Test the call with the same input on 2.31.1 and 3.5.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `system_prompt` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `system_prompt` go when you replay a call to `run` against 3.5.0? Check the wrapper as well as the function signature.

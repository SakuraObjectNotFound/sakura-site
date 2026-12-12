---
title: "langchain-core 1.2.29 · utils.count_tokens_approximately adds the named parameter tokens_per_image"
description: "Comparing the 0.3.84 and 1.2.29 Python distributions reveals a change to utils.count_tokens_approximately. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-14", "source": "https://pypi.org/project/langchain-core/1.2.29/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 的 0.3.84 和 1.2.29 两份 Python 发行文件，utils.count_tokens_approximately 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `langchain_core.messages.utils.count_tokens_approximately` shows the following differences.

- New named parameters · `tokens_per_image`, `use_usage_metadata_scaling`, `tools`

## How to check the evidence

The comparison uses `langchain_core-0.3.84-py3-none-any.whl` and `langchain_core-1.2.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.84-py3-none-any.whl" "langchain_core.messages.utils.count_tokens_approximately"
python inspect_ai_wheel.py "langchain_core-1.2.29-py3-none-any.whl" "langchain_core.messages.utils.count_tokens_approximately"
```

[PyPI · 0.3.84 · 2026-04-08](https://pypi.org/project/langchain-core/0.3.84/#files) · [PyPI · 1.2.29 · 2026-04-14](https://pypi.org/project/langchain-core/1.2.29/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `tokens_per_image` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?

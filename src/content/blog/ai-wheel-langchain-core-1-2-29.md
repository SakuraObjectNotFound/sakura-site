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
updatedDate: 2026-12-12
---

## Comparing 0.3.84 with 1.2.29

Compare the signature of `langchain_core.messages.utils.count_tokens_approximately` in 0.3.84 and 1.2.29. Start with the arguments your application passes by name.

- New named parameters · `tokens_per_image`, `use_usage_metadata_scaling`, `tools`

## Inspect both wheels

The comparison uses `langchain_core-0.3.84-py3-none-any.whl` and `langchain_core-1.2.29-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.84-py3-none-any.whl" "langchain_core.messages.utils.count_tokens_approximately"
python inspect_ai_wheel.py "langchain_core-1.2.29-py3-none-any.whl" "langchain_core.messages.utils.count_tokens_approximately"
```

[PyPI · 0.3.84 · 2026-04-08](https://pypi.org/project/langchain-core/0.3.84/#files) · [PyPI · 1.2.29 · 2026-04-14](https://pypi.org/project/langchain-core/1.2.29/#files)

## A regression check for your project

Take a working 0.3.84 call to `count_tokens_approximately` and repeat it on 1.2.29 with the same arguments. Then pass `tokens_per_image` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.29.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `tokens_per_image` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `count_tokens_approximately` use when you omit `tokens_per_image` in 1.2.29? Which observable result would you compare with 0.3.84?

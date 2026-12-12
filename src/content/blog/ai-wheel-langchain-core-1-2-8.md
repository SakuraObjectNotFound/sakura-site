---
title: "langchain-core 1.2.8 · utils.get_buffer_string adds the named parameter system_prefix"
description: "Comparing the 0.3.83 and 1.2.8 Python distributions reveals a change to utils.get_buffer_string. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-02", "source": "https://pypi.org/project/langchain-core/1.2.8/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 的 0.3.83 和 1.2.8 两份 Python 发行文件，utils.get_buffer_string 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.3.83 with 1.2.8

Compare the signature of `langchain_core.messages.utils.get_buffer_string` in 0.3.83 and 1.2.8. Start with the arguments your application passes by name.

- New named parameters · `system_prefix`, `function_prefix`, `tool_prefix`, `message_separator`, `format`

## Inspect both wheels

The comparison uses `langchain_core-0.3.83-py3-none-any.whl` and `langchain_core-1.2.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.83-py3-none-any.whl" "langchain_core.messages.utils.get_buffer_string"
python inspect_ai_wheel.py "langchain_core-1.2.8-py3-none-any.whl" "langchain_core.messages.utils.get_buffer_string"
```

[PyPI · 0.3.83 · 2026-01-13](https://pypi.org/project/langchain-core/0.3.83/#files) · [PyPI · 1.2.8 · 2026-02-02](https://pypi.org/project/langchain-core/1.2.8/#files)

## A regression check for your project

Take a working 0.3.83 call to `get_buffer_string` and repeat it on 1.2.8 with the same arguments. Then pass `system_prefix` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.8.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `system_prefix` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_buffer_string` use when you omit `system_prefix` in 1.2.8? Which observable result would you compare with 0.3.83?

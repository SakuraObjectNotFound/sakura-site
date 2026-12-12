---
title: "langchain-core 1.2.6 · convert.tool adds the named parameter extras"
description: "Comparing the 0.3.81 and 1.2.6 Python distributions reveals a change to convert.tool. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-02", "source": "https://pypi.org/project/langchain-core/1.2.6/#files", "publisher": "langchain-core · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 langchain-core 的 0.3.81 和 1.2.6 两份 Python 发行文件，convert.tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.3.81 with 1.2.6

Compare the signature of `langchain_core.tools.convert.tool` in 0.3.81 and 1.2.6. Start with the arguments your application passes by name.

- New named parameters · `extras`

## Inspect both wheels

The comparison uses `langchain_core-0.3.81-py3-none-any.whl` and `langchain_core-1.2.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langchain_core-0.3.81-py3-none-any.whl" "langchain_core.tools.convert.tool"
python inspect_ai_wheel.py "langchain_core-1.2.6-py3-none-any.whl" "langchain_core.tools.convert.tool"
```

[PyPI · 0.3.81 · 2025-12-23](https://pypi.org/project/langchain-core/0.3.81/#files) · [PyPI · 1.2.6 · 2026-01-02](https://pypi.org/project/langchain-core/1.2.6/#files)

## A regression check for your project

Take a working 0.3.81 call to `tool` and repeat it on 1.2.6 with the same arguments. Then pass `extras` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.6.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `extras` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `tool` use when you omit `extras` in 1.2.6? Which observable result would you compare with 0.3.81?

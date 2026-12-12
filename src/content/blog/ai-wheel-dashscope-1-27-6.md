---
title: "dashscope 1.27.6 · messages.tool_result_for_history adds the named parameter note"
description: "Comparing the 1.27.5 and 1.27.6 Python distributions reveals a change to messages.tool_result_for_history. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-17", "source": "https://pypi.org/project/dashscope/1.27.6/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 1.27.5 和 1.27.6 两份 Python 发行文件，messages.tool_result_for_history 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.27.5 with 1.27.6

Compare the signature of `dashscope.acli.utils.messages.tool_result_for_history` in 1.27.5 and 1.27.6. Start with the arguments your application passes by name.

- New named parameters · `note`

## Inspect both wheels

The comparison uses `dashscope-1.27.5-py3-none-any.whl` and `dashscope-1.27.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-1.27.5-py3-none-any.whl" "dashscope.acli.utils.messages.tool_result_for_history"
python inspect_ai_wheel.py "dashscope-1.27.6-py3-none-any.whl" "dashscope.acli.utils.messages.tool_result_for_history"
```

[PyPI · 1.27.5 · 2026-09-11](https://pypi.org/project/dashscope/1.27.5/#files) · [PyPI · 1.27.6 · 2026-09-17](https://pypi.org/project/dashscope/1.27.6/#files)

## A regression check for your project

Take a working 1.27.5 call to `tool_result_for_history` and repeat it on 1.27.6 with the same arguments. Then pass `note` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.27.6.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `note` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `tool_result_for_history` use when you omit `note` in 1.27.6? Which observable result would you compare with 1.27.5?

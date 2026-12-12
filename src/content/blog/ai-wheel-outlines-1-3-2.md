---
title: "outlines 1.3.2 · backends.get_json_schema_logits_processor adds the named parameter whitespace_pattern"
description: "Comparing the 1.3.1 and 1.3.2 Python distributions reveals a change to backends.get_json_schema_logits_processor. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/outlines/1.3.2/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 outlines 的 1.3.1 和 1.3.2 两份 Python 发行文件，backends.get_json_schema_logits_processor 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.3.1 with 1.3.2

Compare the signature of `outlines.backends.get_json_schema_logits_processor` in 1.3.1 and 1.3.2. Start with the arguments your application passes by name.

- New named parameters · `whitespace_pattern`

## Inspect both wheels

The comparison uses `outlines-1.3.1-py3-none-any.whl` and `outlines-1.3.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "outlines-1.3.1-py3-none-any.whl" "outlines.backends.get_json_schema_logits_processor"
python inspect_ai_wheel.py "outlines-1.3.2-py3-none-any.whl" "outlines.backends.get_json_schema_logits_processor"
```

[PyPI · 1.3.1 · 2026-06-30](https://pypi.org/project/outlines/1.3.1/#files) · [PyPI · 1.3.2 · 2026-07-20](https://pypi.org/project/outlines/1.3.2/#files)

## A regression check for your project

Take a working 1.3.1 call to `get_json_schema_logits_processor` and repeat it on 1.3.2 with the same arguments. Then pass `whitespace_pattern` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.3.2.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `whitespace_pattern` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_json_schema_logits_processor` use when you omit `whitespace_pattern` in 1.3.2? Which observable result would you compare with 1.3.1?

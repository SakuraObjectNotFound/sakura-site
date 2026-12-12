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
---

## What changed in the distributions

The definition of `outlines.backends.get_json_schema_logits_processor` shows the following differences.

- New named parameters · `whitespace_pattern`

## How to check the evidence

The comparison uses `outlines-1.3.1-py3-none-any.whl` and `outlines-1.3.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "outlines-1.3.1-py3-none-any.whl" "outlines.backends.get_json_schema_logits_processor"
python inspect_ai_wheel.py "outlines-1.3.2-py3-none-any.whl" "outlines.backends.get_json_schema_logits_processor"
```

[PyPI · 1.3.1 · 2026-06-30](https://pypi.org/project/outlines/1.3.1/#files) · [PyPI · 1.3.2 · 2026-07-20](https://pypi.org/project/outlines/1.3.2/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `whitespace_pattern` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?

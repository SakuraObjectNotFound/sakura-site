---
title: "strands-agents 1.68.0 · Model.stream adds the named parameter model_state"
description: "Comparing the 1.67.0 and 1.68.0 Python distributions reveals a change to Model.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-27", "source": "https://pypi.org/project/strands-agents/1.68.0/#files", "publisher": "strands-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 strands-agents 的 1.67.0 和 1.68.0 两份 Python 发行文件，Model.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.67.0 with 1.68.0

Compare the signature of `strands.models.model.Model.stream` in 1.67.0 and 1.68.0. Start with the arguments your application passes by name.

- New named parameters · `model_state`, `dynamic_trailing_blocks`

## Inspect both wheels

The comparison uses `strands_agents-1.67.0-py3-none-any.whl` and `strands_agents-1.68.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "strands_agents-1.67.0-py3-none-any.whl" "strands.models.model.Model.stream"
python inspect_ai_wheel.py "strands_agents-1.68.0-py3-none-any.whl" "strands.models.model.Model.stream"
```

[PyPI · 1.67.0 · 2026-11-25](https://pypi.org/project/strands-agents/1.67.0/#files) · [PyPI · 1.68.0 · 2026-11-27](https://pypi.org/project/strands-agents/1.68.0/#files)

## A regression check for your project

Take a working 1.67.0 call to `stream` and repeat it on 1.68.0 with the same arguments. Then pass `model_state` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.68.0.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `model_state` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `stream` use when you omit `model_state` in 1.68.0? Which observable result would you compare with 1.67.0?

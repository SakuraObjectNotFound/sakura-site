---
title: "crewai 1.15.0 · Flow.from_checkpoint adds the named parameter definition"
description: "Comparing the 1.14.7 and 1.15.0 Python distributions reveals a change to Flow.from_checkpoint. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/crewai/1.15.0/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 crewai 的 1.14.7 和 1.15.0 两份 Python 发行文件，Flow.from_checkpoint 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.14.7 with 1.15.0

Compare the signature of `crewai.flow.runtime.Flow.from_checkpoint` in 1.14.7 and 1.15.0. Start with the arguments your application passes by name.

- New named parameters · `definition`

## Inspect both wheels

The comparison uses `crewai-1.14.7-py3-none-any.whl` and `crewai-1.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "crewai-1.14.7-py3-none-any.whl" "crewai.flow.runtime.Flow.from_checkpoint"
python inspect_ai_wheel.py "crewai-1.15.0-py3-none-any.whl" "crewai.flow.runtime.Flow.from_checkpoint"
```

[PyPI · 1.14.7 · 2026-06-11](https://pypi.org/project/crewai/1.14.7/#files) · [PyPI · 1.15.0 · 2026-06-25](https://pypi.org/project/crewai/1.15.0/#files)

## A regression check for your project

Take a working 1.14.7 call to `from_checkpoint` and repeat it on 1.15.0 with the same arguments. Then pass `definition` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.15.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `definition` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `from_checkpoint` use when you omit `definition` in 1.15.0? Which observable result would you compare with 1.14.7?

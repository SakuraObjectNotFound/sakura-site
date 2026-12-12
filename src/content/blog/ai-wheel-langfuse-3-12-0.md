---
title: "langfuse 3.12.0 · ScoreDataType.visit adds the named parameter correction"
description: "Comparing the 3.11.2 and 3.12.0 Python distributions reveals a change to ScoreDataType.visit. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-13", "source": "https://pypi.org/project/langfuse/3.12.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langfuse 的 3.11.2 和 3.12.0 两份 Python 发行文件，ScoreDataType.visit 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.11.2 with 3.12.0

Compare the signature of `langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit` in 3.11.2 and 3.12.0. Start with the arguments your application passes by name.

- New named parameters · `correction`
- New names without a default · `correction`

## Inspect both wheels

The comparison uses `langfuse-3.11.2-py3-none-any.whl` and `langfuse-3.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langfuse-3.11.2-py3-none-any.whl" "langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit"
python inspect_ai_wheel.py "langfuse-3.12.0-py3-none-any.whl" "langfuse.api.resources.commons.types.score_data_type.ScoreDataType.visit"
```

[PyPI · 3.11.2 · 2025-12-23](https://pypi.org/project/langfuse/3.11.2/#files) · [PyPI · 3.12.0 · 2026-01-13](https://pypi.org/project/langfuse/3.12.0/#files)

## A regression check for your project

Find a call to `visit` in your tests that worked with 3.11.2. Bind its arguments against the 3.12.0 signature. Record where `correction` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `correction` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `correction`? What should happen if it reaches `visit` without that value?

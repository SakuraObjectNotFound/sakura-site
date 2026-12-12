---
title: "deepeval 4.2.6 · models.initialize_system_one_model adds the named parameter model"
description: "Comparing the 4.2.5 and 4.2.6 Python distributions reveals a change to models.initialize_system_one_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/deepeval/4.2.6/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 4.2.5 和 4.2.6 两份 Python 发行文件，models.initialize_system_one_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `deepeval.metrics.utils.models.initialize_system_one_model` shows the following differences.

- New named parameters · `model`, `eval_mode`

## How to check the evidence

The comparison uses `deepeval-4.2.5-py3-none-any.whl` and `deepeval-4.2.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.2.5-py3-none-any.whl" "deepeval.metrics.utils.models.initialize_system_one_model"
python inspect_ai_wheel.py "deepeval-4.2.6-py3-none-any.whl" "deepeval.metrics.utils.models.initialize_system_one_model"
```

[PyPI · 4.2.5 · 2026-09-22](https://pypi.org/project/deepeval/4.2.5/#files) · [PyPI · 4.2.6 · 2026-09-24](https://pypi.org/project/deepeval/4.2.6/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

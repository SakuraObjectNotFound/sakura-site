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
updatedDate: 2026-12-12
---

## Comparing 4.2.5 with 4.2.6

Compare the signature of `deepeval.metrics.utils.models.initialize_system_one_model` in 4.2.5 and 4.2.6. Start with the arguments your application passes by name.

- New named parameters · `model`, `eval_mode`

## Inspect both wheels

The comparison uses `deepeval-4.2.5-py3-none-any.whl` and `deepeval-4.2.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.2.5-py3-none-any.whl" "deepeval.metrics.utils.models.initialize_system_one_model"
python inspect_ai_wheel.py "deepeval-4.2.6-py3-none-any.whl" "deepeval.metrics.utils.models.initialize_system_one_model"
```

[PyPI · 4.2.5 · 2026-09-22](https://pypi.org/project/deepeval/4.2.5/#files) · [PyPI · 4.2.6 · 2026-09-24](https://pypi.org/project/deepeval/4.2.6/#files)

## A regression check for your project

Take a working 4.2.5 call to `initialize_system_one_model` and repeat it on 4.2.6 with the same arguments. Then pass `model` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.2.6.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `model` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `initialize_system_one_model` use when you omit `model` in 4.2.6? Which observable result would you compare with 4.2.5?

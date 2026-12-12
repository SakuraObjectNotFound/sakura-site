---
title: "pydantic-evals 2.81.0 · Dataset.evaluate_sync adds the named parameter task_timeout"
description: "Comparing the 1.107.12 and 2.81.0 Python distributions reveals a change to Dataset.evaluate_sync. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/pydantic-evals/2.81.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-evals 的 1.107.12 和 2.81.0 两份 Python 发行文件，Dataset.evaluate_sync 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.107.12 with 2.81.0

Compare the signature of `pydantic_evals.dataset.Dataset.evaluate_sync` in 1.107.12 and 2.81.0. Start with the arguments your application passes by name.

- New named parameters · `task_timeout`

## Inspect both wheels

The comparison uses `pydantic_evals-1.107.12-py3-none-any.whl` and `pydantic_evals-2.81.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_evals-1.107.12-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate_sync"
python inspect_ai_wheel.py "pydantic_evals-2.81.0-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate_sync"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-evals/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-evals/2.81.0/#files)

## A regression check for your project

Take a working 1.107.12 call to `evaluate_sync` and repeat it on 2.81.0 with the same arguments. Then pass `task_timeout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.81.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `task_timeout` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `evaluate_sync` use when you omit `task_timeout` in 2.81.0? Which observable result would you compare with 1.107.12?

---
title: "pydantic-evals 1.73.0 · Dataset.evaluate adds the named parameter lifecycle"
description: "Comparing the 1.72.0 and 1.73.0 Python distributions reveals a change to Dataset.evaluate. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://pypi.org/project/pydantic-evals/1.73.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-evals 的 1.72.0 和 1.73.0 两份 Python 发行文件，Dataset.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.72.0 with 1.73.0

Compare the signature of `pydantic_evals.dataset.Dataset.evaluate` in 1.72.0 and 1.73.0. Start with the arguments your application passes by name.

- New named parameters · `lifecycle`

## Inspect both wheels

The comparison uses `pydantic_evals-1.72.0-py3-none-any.whl` and `pydantic_evals-1.73.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pydantic_evals-1.72.0-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate"
python inspect_ai_wheel.py "pydantic_evals-1.73.0-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate"
```

[PyPI · 1.72.0 · 2026-03-26](https://pypi.org/project/pydantic-evals/1.72.0/#files) · [PyPI · 1.73.0 · 2026-03-27](https://pypi.org/project/pydantic-evals/1.73.0/#files)

## A regression check for your project

Take a working 1.72.0 call to `evaluate` and repeat it on 1.73.0 with the same arguments. Then pass `lifecycle` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.73.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `lifecycle` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `evaluate` use when you omit `lifecycle` in 1.73.0? Which observable result would you compare with 1.72.0?

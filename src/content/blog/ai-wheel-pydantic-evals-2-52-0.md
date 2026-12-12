---
title: "pydantic-evals 2.52.0 · EvaluationReport.console_table adds the named parameter ascii_only"
description: "Comparing the 1.107.7 and 2.52.0 Python distributions reveals a change to EvaluationReport.console_table. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-evals/2.52.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 pydantic-evals 的 1.107.7 和 2.52.0 两份 Python 发行文件，EvaluationReport.console_table 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.107.7 with 2.52.0

Compare the signature of `pydantic_evals.reporting.EvaluationReport.console_table` in 1.107.7 and 2.52.0. Start with the arguments your application passes by name.

- New named parameters · `ascii_only`

## Inspect both wheels

The comparison uses `pydantic_evals-1.107.7-py3-none-any.whl` and `pydantic_evals-2.52.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_evals-1.107.7-py3-none-any.whl" "pydantic_evals.reporting.EvaluationReport.console_table"
python inspect_ai_wheel.py "pydantic_evals-2.52.0-py3-none-any.whl" "pydantic_evals.reporting.EvaluationReport.console_table"
```

[PyPI · 1.107.7 · 2026-09-30](https://pypi.org/project/pydantic-evals/1.107.7/#files) · [PyPI · 2.52.0 · 2026-09-30](https://pypi.org/project/pydantic-evals/2.52.0/#files)

## A regression check for your project

Take a working 1.107.7 call to `console_table` and repeat it on 2.52.0 with the same arguments. Then pass `ascii_only` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.52.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

`pydantic_evals.reporting.EvaluationReport.console_table` gained `ascii_only` with a default in 2.52.0. I would first replay the call used in 1.107.7, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `console_table` use when you omit `ascii_only` in 2.52.0? Which observable result would you compare with 1.107.7?

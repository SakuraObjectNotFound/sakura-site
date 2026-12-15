---
title: "pydantic-evals 2.52.0 · EvaluationReport.console_table adds the named parameter ascii_only"
description: "Zoom past the package name and into the signature to spot this one. EvaluationReport.console_table names ascii_only explicitly in pydantic-evals 2.52.0. The 1.107.7 signature leaves it off the list."
pubDate: 2026-10-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-30", "source": "https://pypi.org/project/pydantic-evals/2.52.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "只看包名看不出这点变化，放大到函数签名试试。EvaluationReport.console_table 在 pydantic-evals 2.52.0 明列了 ascii_only，1.107.7 的签名没列这一项。"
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

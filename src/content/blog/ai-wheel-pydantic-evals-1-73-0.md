---
title: "pydantic-evals 1.73.0 · Dataset.evaluate adds the named parameter lifecycle"
description: "Meet the new arrival. Did it bring a default? Dataset.evaluate names lifecycle explicitly in pydantic-evals 1.73.0. The 1.72.0 signature leaves it off the list."
pubDate: 2026-03-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-27", "source": "https://pypi.org/project/pydantic-evals/1.73.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？Dataset.evaluate 在 pydantic-evals 1.73.0 明列了 lifecycle，1.72.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.72.0 with 1.73.0

Compare the signature of `pydantic_evals.dataset.Dataset.evaluate` in 1.72.0 and 1.73.0. Start with the arguments your application passes by name.

- New named parameters · `lifecycle`

## Inspect both wheels

The comparison uses `pydantic_evals-1.72.0-py3-none-any.whl` and `pydantic_evals-1.73.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_evals-1.72.0-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate"
python inspect_ai_wheel.py "pydantic_evals-1.73.0-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate"
```

[PyPI · 1.72.0 · 2026-03-26](https://pypi.org/project/pydantic-evals/1.72.0/#files) · [PyPI · 1.73.0 · 2026-03-27](https://pypi.org/project/pydantic-evals/1.73.0/#files)

## A regression check for your project

Take a working 1.72.0 call to `evaluate` and repeat it on 1.73.0 with the same arguments. Then pass `lifecycle` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.73.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`pydantic_evals.dataset.Dataset.evaluate` gained `lifecycle` with a default in 1.73.0. I would first replay the call used in 1.72.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `evaluate` use when you omit `lifecycle` in 1.73.0? Which observable result would you compare with 1.72.0?

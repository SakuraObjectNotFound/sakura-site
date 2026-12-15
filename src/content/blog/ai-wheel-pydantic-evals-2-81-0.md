---
title: "pydantic-evals 2.81.0 · Dataset.evaluate_sync adds the named parameter task_timeout"
description: "It’s on the nameplate now. Did your old code ever pass it? pydantic-evals 2.81.0 adds task_timeout to the named parameters of Dataset.evaluate_sync compared with 1.107.12."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/pydantic-evals/2.81.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "新版把名字写在明处了，旧代码传过它吗？pydantic-evals 1.107.12 → 2.81.0，Dataset.evaluate_sync 新增显式参数 task_timeout。"
updatedDate: 2026-12-12
---

## Comparing 1.107.12 with 2.81.0

Compare the signature of `pydantic_evals.dataset.Dataset.evaluate_sync` in 1.107.12 and 2.81.0. Start with the arguments your application passes by name.

- New named parameters · `task_timeout`

## Inspect both wheels

The comparison uses `pydantic_evals-1.107.12-py3-none-any.whl` and `pydantic_evals-2.81.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_evals-1.107.12-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate_sync"
python inspect_ai_wheel.py "pydantic_evals-2.81.0-py3-none-any.whl" "pydantic_evals.dataset.Dataset.evaluate_sync"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-evals/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-evals/2.81.0/#files)

## A regression check for your project

Take a working 1.107.12 call to `evaluate_sync` and repeat it on 2.81.0 with the same arguments. Then pass `task_timeout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.81.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`pydantic_evals.dataset.Dataset.evaluate_sync` gained `task_timeout` with a default in 2.81.0. I would first replay the call used in 1.107.12, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `evaluate_sync` use when you omit `task_timeout` in 2.81.0? Which observable result would you compare with 1.107.12?

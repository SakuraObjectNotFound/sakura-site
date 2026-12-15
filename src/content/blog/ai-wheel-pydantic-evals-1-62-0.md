---
title: "pydantic-evals 1.62.0 · ROCAUCEvaluator.evaluate appears in the wheel"
description: "pydantic-evals 1.62.0 defines ROCAUCEvaluator.evaluate. The same path in 1.61.0 has no matching definition. A new face. Read its introduction in the source."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/pydantic-evals/1.62.0/#files", "publisher": "pydantic-evals · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "pydantic-evals 1.61.0 → 1.62.0，新版源码里找到了 ROCAUCEvaluator.evaluate，旧包同一路径没有对应定义。多了一位新面孔，先看看它在源码里怎么自我介绍。"
updatedDate: 2026-12-12
---

## Comparing 1.61.0 with 1.62.0

The inspected source contains a definition for `pydantic_evals.evaluators.report_common.ROCAUCEvaluator.evaluate` in 1.62.0. The corresponding path in the other wheel has no matching definition.

Named parameters: `ctx`

Parameters with no declared default include `ctx`.

## Inspect both wheels

The comparison uses `pydantic_evals-1.61.0-py3-none-any.whl` and `pydantic_evals-1.62.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pydantic_evals-1.61.0-py3-none-any.whl" "pydantic_evals.evaluators.report_common.ROCAUCEvaluator.evaluate"
python inspect_ai_wheel.py "pydantic_evals-1.62.0-py3-none-any.whl" "pydantic_evals.evaluators.report_common.ROCAUCEvaluator.evaluate"
```

[PyPI · 1.61.0 · 2026-02-18](https://pypi.org/project/pydantic-evals/1.61.0/#files) · [PyPI · 1.62.0 · 2026-02-19](https://pypi.org/project/pydantic-evals/1.62.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `evaluate`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-02/)

## Reflections

The 1.62.0 source contains a synchronous definition for `pydantic_evals.evaluators.report_common.ROCAUCEvaluator.evaluate`. The scan found none at that path in 1.61.0. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.61.0 and 1.62.0, where should it check whether `evaluate` is available?

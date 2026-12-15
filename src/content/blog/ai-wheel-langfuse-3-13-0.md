---
title: "langfuse 3.13.0 · BatchEvaluationRunner.run_async adds the named parameter fetch_trace_fields"
description: "Another named slot. Does your call actually need to fill it? Compare BatchEvaluationRunner.run_async in langfuse 3.12.1 and 3.13.0. The newer signature names fetch_trace_fields explicitly."
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/langfuse/3.13.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？从 langfuse 3.12.1 升到 3.13.0，fetch_trace_fields 出现在 BatchEvaluationRunner.run_async 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 3.12.1 with 3.13.0

Compare the signature of `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` in 3.12.1 and 3.13.0. Start with the arguments your application passes by name.

- New named parameters · `fetch_trace_fields`

## Inspect both wheels

The comparison uses `langfuse-3.12.1-py3-none-any.whl` and `langfuse-3.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langfuse-3.12.1-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
python inspect_ai_wheel.py "langfuse-3.13.0-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
```

[PyPI · 3.12.1 · 2026-01-27](https://pypi.org/project/langfuse/3.12.1/#files) · [PyPI · 3.13.0 · 2026-02-06](https://pypi.org/project/langfuse/3.13.0/#files)

## A regression check for your project

Take a working 3.12.1 call to `run_async` and repeat it on 3.13.0 with the same arguments. Then pass `fetch_trace_fields` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.13.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`langfuse.batch_evaluation.BatchEvaluationRunner.run_async` gained `fetch_trace_fields` with a default in 3.13.0. I would first replay the call used in 3.12.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `run_async` use when you omit `fetch_trace_fields` in 3.13.0? Which observable result would you compare with 3.12.1?

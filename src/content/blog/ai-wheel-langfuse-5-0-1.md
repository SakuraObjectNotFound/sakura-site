---
title: "langfuse 5.0.1 · BatchEvaluationRunner.run_async adds the named parameter fields"
description: "Comparing the 4.18.0 and 5.0.1 Python distributions reveals a change to BatchEvaluationRunner.run_async. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-14", "source": "https://pypi.org/project/langfuse/5.0.1/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langfuse 的 4.18.0 和 5.0.1 两份 Python 发行文件，BatchEvaluationRunner.run_async 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.18.0 with 5.0.1

Compare the signature of `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` in 4.18.0 and 5.0.1. Start with the arguments your application passes by name.

- New named parameters · `fields`
- Names found only in the earlier definition · `scope`, `fetch_trace_fields`, `_additional_trace_tags`
- Names formerly required in the definition · `scope`

## Inspect both wheels

The comparison uses `langfuse-4.18.0-py3-none-any.whl` and `langfuse-5.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langfuse-4.18.0-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
python inspect_ai_wheel.py "langfuse-5.0.1-py3-none-any.whl" "langfuse.batch_evaluation.BatchEvaluationRunner.run_async"
```

[PyPI · 4.18.0 · 2026-10-14](https://pypi.org/project/langfuse/4.18.0/#files) · [PyPI · 5.0.1 · 2026-10-14](https://pypi.org/project/langfuse/5.0.1/#files)

## A regression check for your project

Search your call sites for `scope`. Trace one value through the wrapper down to `run_async`. Test the call with the same input on 4.18.0 and 5.0.1, and check where each version consumes that value.

[This month in AI](/ai/month/2026-10/)

## Reflections

For `langfuse 5.0.1`, I would search configuration dictionaries for `scope`. The signature of `langfuse.batch_evaluation.BatchEvaluationRunner.run_async` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `langfuse.batch_evaluation.BatchEvaluationRunner.run_async`? What test would tell you whether it still controls `scope` after the move from 4.18.0 to 5.0.1?

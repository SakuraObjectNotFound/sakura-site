---
title: "mlflow-skinny 3.10.0 · AbstractStore.link_prompts_to_trace adds the named parameter trace_id"
description: "Comparing the 3.9.0 and 3.10.0 Python distributions reveals a change to AbstractStore.link_prompts_to_trace. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/mlflow-skinny/3.10.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.9.0 和 3.10.0 两份 Python 发行文件，AbstractStore.link_prompts_to_trace 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace` shows the following differences.

- New named parameters · `trace_id`, `prompt_versions`
- Names found only in the earlier definition · `_trace_id`, `_prompt_versions`
- New names without a default · `trace_id`, `prompt_versions`
- Names formerly required in the definition · `_trace_id`, `_prompt_versions`

## How to check the evidence

The comparison uses `mlflow_skinny-3.9.0-py3-none-any.whl` and `mlflow_skinny-3.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.9.0-py3-none-any.whl" "mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace"
python inspect_ai_wheel.py "mlflow_skinny-3.10.0-py3-none-any.whl" "mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace"
```

[PyPI · 3.9.0 · 2026-01-29](https://pypi.org/project/mlflow-skinny/3.9.0/#files) · [PyPI · 3.10.0 · 2026-02-20](https://pypi.org/project/mlflow-skinny/3.10.0/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `trace_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

---
title: "google-adk 2.13.0 · EvaluationGenerator.convert_events_to_eval_invocations in the release files"
description: "Comparing the 2.12.0 and 2.13.0 Python distributions reveals a change to EvaluationGenerator.convert_events_to_eval_invocations. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/google-adk/2.13.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 2.12.0 和 2.13.0 两份 Python 发行文件，EvaluationGenerator.convert_events_to_eval_invocations 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` shows the following differences.

- New named parameters · `model_durations_per_invocation`, `tool_durations_per_invocation`

## How to check the evidence

The comparison uses `google_adk-2.12.0-py3-none-any.whl` and `google_adk-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-2.12.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
python inspect_ai_wheel.py "google_adk-2.13.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
```

[PyPI · 2.12.0 · 2026-10-13](https://pypi.org/project/google-adk/2.12.0/#files) · [PyPI · 2.13.0 · 2026-10-23](https://pypi.org/project/google-adk/2.13.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `model_durations_per_invocation` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

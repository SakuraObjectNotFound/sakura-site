---
title: "google-adk 2.7.0 · AgentEvaluator.evaluate adds the named parameter artifact_service"
description: "Comparing the 1.38.0 and 2.7.0 Python distributions reveals a change to AgentEvaluator.evaluate. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/google-adk/2.7.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.38.0 和 2.7.0 两份 Python 发行文件，AgentEvaluator.evaluate 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate` shows the following differences.

- New named parameters · `artifact_service`, `output_file`, `app_name`, `eval_set_results_manager`

## How to check the evidence

The comparison uses `google_adk-1.38.0-py3-none-any.whl` and `google_adk-2.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.38.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate"
python inspect_ai_wheel.py "google_adk-2.7.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate"
```

[PyPI · 1.38.0 · 2026-08-07](https://pypi.org/project/google-adk/1.38.0/#files) · [PyPI · 2.7.0 · 2026-08-13](https://pypi.org/project/google-adk/2.7.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `artifact_service` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

---
title: "google-adk 2.9.0 · AgentEvaluator.evaluate_eval_set adds the named parameter artifact_service"
description: "Comparing the 1.39.1 and 2.9.0 Python distributions reveals a change to AgentEvaluator.evaluate_eval_set. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://pypi.org/project/google-adk/2.9.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 google-adk 的 1.39.1 和 2.9.0 两份 Python 发行文件，AgentEvaluator.evaluate_eval_set 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.39.1 with 2.9.0

Compare the signature of `google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate_eval_set` in 1.39.1 and 2.9.0. Start with the arguments your application passes by name.

- New named parameters · `artifact_service`, `output_file`, `app_name`, `eval_set_results_manager`

## Inspect both wheels

The comparison uses `google_adk-1.39.1-py3-none-any.whl` and `google_adk-2.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "google_adk-1.39.1-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate_eval_set"
python inspect_ai_wheel.py "google_adk-2.9.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate_eval_set"
```

[PyPI · 1.39.1 · 2026-08-27](https://pypi.org/project/google-adk/1.39.1/#files) · [PyPI · 2.9.0 · 2026-09-10](https://pypi.org/project/google-adk/2.9.0/#files)

## A regression check for your project

Take a working 1.39.1 call to `evaluate_eval_set` and repeat it on 2.9.0 with the same arguments. Then pass `artifact_service` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.9.0.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `artifact_service` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `evaluate_eval_set` use when you omit `artifact_service` in 2.9.0? Which observable result would you compare with 1.39.1?

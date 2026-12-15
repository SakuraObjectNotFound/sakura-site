---
title: "google-adk 2.7.0 · AgentEvaluator.evaluate adds the named parameter artifact_service"
description: "Pairing old code with new docs? Circle this name. google-adk 2.7.0 adds artifact_service to the named parameters of AgentEvaluator.evaluate compared with 1.38.0."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://pypi.org/project/google-adk/2.7.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "老版本和新文档同桌时，这个名字值得圈出来。google-adk 1.38.0 → 2.7.0，AgentEvaluator.evaluate 新增显式参数 artifact_service。"
updatedDate: 2026-12-12
---

## Comparing 1.38.0 with 2.7.0

Compare the signature of `google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate` in 1.38.0 and 2.7.0. Start with the arguments your application passes by name.

- New named parameters · `artifact_service`, `output_file`, `app_name`, `eval_set_results_manager`

## Inspect both wheels

The comparison uses `google_adk-1.38.0-py3-none-any.whl` and `google_adk-2.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_adk-1.38.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate"
python inspect_ai_wheel.py "google_adk-2.7.0-py3-none-any.whl" "google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate"
```

[PyPI · 1.38.0 · 2026-08-07](https://pypi.org/project/google-adk/1.38.0/#files) · [PyPI · 2.7.0 · 2026-08-13](https://pypi.org/project/google-adk/2.7.0/#files)

## A regression check for your project

Take a working 1.38.0 call to `evaluate` and repeat it on 2.7.0 with the same arguments. Then pass `artifact_service` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.7.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate` gained `artifact_service` with a default in 2.7.0. I would first replay the call used in 1.38.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `google.adk.evaluation.agent_evaluator.AgentEvaluator.evaluate`? What test would tell you whether it still controls `artifact_service` after the move from 1.38.0 to 2.7.0?

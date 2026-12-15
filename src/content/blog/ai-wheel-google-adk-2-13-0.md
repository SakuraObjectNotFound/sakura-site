---
title: "google-adk 2.13.0 · EvaluationGenerator.convert_events_to_eval_invocations in the release files"
description: "Another named slot. Does your call actually need to fill it? google-adk 2.13.0 adds model_durations_per_invocation to the named parameters of EvaluationGenerator.convert_events_to_eval_invocations compared with 2.12.0."
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/google-adk/2.13.0/#files", "publisher": "google-adk · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？google-adk 2.12.0 → 2.13.0，EvaluationGenerator.convert_events_to_eval_invocations 新增显式参数 model_durations_per_invocation。"
updatedDate: 2026-12-12
---

## Comparing 2.12.0 with 2.13.0

Compare the signature of `google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` in 2.12.0 and 2.13.0. Start with the arguments your application passes by name.

- New named parameters · `model_durations_per_invocation`, `tool_durations_per_invocation`

## Inspect both wheels

The comparison uses `google_adk-2.12.0-py3-none-any.whl` and `google_adk-2.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "google_adk-2.12.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
python inspect_ai_wheel.py "google_adk-2.13.0-py3-none-any.whl" "google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations"
```

[PyPI · 2.12.0 · 2026-10-13](https://pypi.org/project/google-adk/2.12.0/#files) · [PyPI · 2.13.0 · 2026-10-23](https://pypi.org/project/google-adk/2.13.0/#files)

## A regression check for your project

Take a working 2.12.0 call to `convert_events_to_eval_invocations` and repeat it on 2.13.0 with the same arguments. Then pass `model_durations_per_invocation` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.13.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations` gained `model_durations_per_invocation` with a default in 2.13.0. I would first replay the call used in 2.12.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `google.adk.evaluation.evaluation_generator.EvaluationGenerator.convert_events_to_eval_invocations`? What test would tell you whether it still controls `model_durations_per_invocation` after the move from 2.12.0 to 2.13.0?

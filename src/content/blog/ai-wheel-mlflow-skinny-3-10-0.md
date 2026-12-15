---
title: "mlflow-skinny 3.10.0 · AbstractStore.link_prompts_to_trace adds the named parameter trace_id"
description: "AbstractStore.link_prompts_to_trace names trace_id explicitly in mlflow-skinny 3.10.0. The 3.9.0 signature leaves it off the list. Give that old call a checkup against the new parameter list."
pubDate: 2026-02-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-20", "source": "https://pypi.org/project/mlflow-skinny/3.10.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "AbstractStore.link_prompts_to_trace 在 mlflow-skinny 3.10.0 明列了 trace_id，3.9.0 的签名没列这一项。给旧调用做体检，先摸清新版的形参。"
updatedDate: 2026-12-12
---

## Comparing 3.9.0 with 3.10.0

Compare the signature of `mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace` in 3.9.0 and 3.10.0. Start with the arguments your application passes by name.

- New named parameters · `trace_id`, `prompt_versions`
- Names found only in the earlier definition · `_trace_id`, `_prompt_versions`
- New names without a default · `trace_id`, `prompt_versions`
- Names formerly required in the definition · `_trace_id`, `_prompt_versions`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.9.0-py3-none-any.whl` and `mlflow_skinny-3.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.9.0-py3-none-any.whl" "mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace"
python inspect_ai_wheel.py "mlflow_skinny-3.10.0-py3-none-any.whl" "mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace"
```

[PyPI · 3.9.0 · 2026-01-29](https://pypi.org/project/mlflow-skinny/3.9.0/#files) · [PyPI · 3.10.0 · 2026-02-20](https://pypi.org/project/mlflow-skinny/3.10.0/#files)

## A regression check for your project

Find a call to `link_prompts_to_trace` in your tests that worked with 3.9.0. Bind its arguments against the 3.10.0 signature. Record where `trace_id` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-02/)

## Reflections

`mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace` requires `trace_id` in 3.10.0. The name `_trace_id` from 3.9.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mlflow.store.tracking.abstract_store.AbstractStore.link_prompts_to_trace`? What test would tell you whether it still controls `trace_id` after the move from 3.9.0 to 3.10.0?

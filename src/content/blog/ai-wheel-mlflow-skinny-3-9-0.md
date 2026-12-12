---
title: "mlflow-skinny 3.9.0 · GatewayStoreMixin.attach_model_to_endpoint adds the named parameter model_config"
description: "Comparing the 3.8.1 and 3.9.0 Python distributions reveals a change to GatewayStoreMixin.attach_model_to_endpoint. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/mlflow-skinny/3.9.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.8.1 和 3.9.0 两份 Python 发行文件，GatewayStoreMixin.attach_model_to_endpoint 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.8.1 with 3.9.0

Compare the signature of `mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint` in 3.8.1 and 3.9.0. Start with the arguments your application passes by name.

- New named parameters · `model_config`
- Names found only in the earlier definition · `model_definition_id`, `weight`
- New names without a default · `model_config`
- Names formerly required in the definition · `model_definition_id`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.8.1-py3-none-any.whl` and `mlflow_skinny-3.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.8.1-py3-none-any.whl" "mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint"
python inspect_ai_wheel.py "mlflow_skinny-3.9.0-py3-none-any.whl" "mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint"
```

[PyPI · 3.8.1 · 2025-12-26](https://pypi.org/project/mlflow-skinny/3.8.1/#files) · [PyPI · 3.9.0 · 2026-01-29](https://pypi.org/project/mlflow-skinny/3.9.0/#files)

## A regression check for your project

Find a call to `attach_model_to_endpoint` in your tests that worked with 3.8.1. Bind its arguments against the 3.9.0 signature. Record where `model_config` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `model_config` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `model_config`? What should happen if it reaches `attach_model_to_endpoint` without that value?

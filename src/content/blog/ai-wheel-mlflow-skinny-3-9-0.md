---
title: "mlflow-skinny 3.9.0 · GatewayStoreMixin.attach_model_to_endpoint adds the named parameter model_config"
description: "Meet the new arrival. Did it bring a default? Compare GatewayStoreMixin.attach_model_to_endpoint in mlflow-skinny 3.8.1 and 3.9.0. The newer signature names model_config explicitly."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/mlflow-skinny/3.9.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？从 mlflow-skinny 3.8.1 升到 3.9.0，model_config 出现在 GatewayStoreMixin.attach_model_to_endpoint 的显式形参里。"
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

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.8.1-py3-none-any.whl" "mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint"
python inspect_ai_wheel.py "mlflow_skinny-3.9.0-py3-none-any.whl" "mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint"
```

[PyPI · 3.8.1 · 2025-12-26](https://pypi.org/project/mlflow-skinny/3.8.1/#files) · [PyPI · 3.9.0 · 2026-01-29](https://pypi.org/project/mlflow-skinny/3.9.0/#files)

## A regression check for your project

Find a call to `attach_model_to_endpoint` in your tests that worked with 3.8.1. Bind its arguments against the 3.9.0 signature. Record where `model_config` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

`mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint` requires `model_config` in 3.9.0. The name `model_definition_id` from 3.8.1 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `mlflow.store.tracking.gateway.abstract_mixin.GatewayStoreMixin.attach_model_to_endpoint`? What test would tell you whether it still controls `model_config` after the move from 3.8.1 to 3.9.0?

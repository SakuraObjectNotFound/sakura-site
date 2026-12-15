---
title: "mlflow-skinny 3.12.0 · transformers.log_model adds the named parameter base_model_path"
description: "Meet the new arrival. Did it bring a default? mlflow-skinny 3.12.0 adds base_model_path to the named parameters of transformers.log_model compared with 3.11.1."
pubDate: 2026-05-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-05", "source": "https://pypi.org/project/mlflow-skinny/3.12.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？mlflow-skinny 3.11.1 → 3.12.0，transformers.log_model 新增显式参数 base_model_path。"
updatedDate: 2026-12-12
---

## Comparing 3.11.1 with 3.12.0

Compare the signature of `mlflow.transformers.log_model` in 3.11.1 and 3.12.0. Start with the arguments your application passes by name.

- New named parameters · `base_model_path`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.11.1-py3-none-any.whl` and `mlflow_skinny-3.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.11.1-py3-none-any.whl" "mlflow.transformers.log_model"
python inspect_ai_wheel.py "mlflow_skinny-3.12.0-py3-none-any.whl" "mlflow.transformers.log_model"
```

[PyPI · 3.11.1 · 2026-04-07](https://pypi.org/project/mlflow-skinny/3.11.1/#files) · [PyPI · 3.12.0 · 2026-05-05](https://pypi.org/project/mlflow-skinny/3.12.0/#files)

## A regression check for your project

Take a working 3.11.1 call to `log_model` and repeat it on 3.12.0 with the same arguments. Then pass `base_model_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.12.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`mlflow.transformers.log_model` gained `base_model_path` with a default in 3.12.0. I would first replay the call used in 3.11.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `log_model` use when you omit `base_model_path` in 3.12.0? Which observable result would you compare with 3.11.1?

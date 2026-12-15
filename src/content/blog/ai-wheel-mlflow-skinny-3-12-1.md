---
title: "mlflow-skinny 3.12.1 · pyfunc.save_model adds the named parameter uv_project_path"
description: "pyfunc.save_model names uv_project_path explicitly in mlflow-skinny 3.12.1. The 3.8.2 signature leaves it off the list. A new name in the signature. Check the small print before filling it in."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/mlflow-skinny/3.12.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "pyfunc.save_model 在 mlflow-skinny 3.12.1 明列了 uv_project_path，3.8.2 的签名没列这一项。签名多了位来客，先别急着给它填值。"
updatedDate: 2026-12-12
---

## Comparing 3.8.2 with 3.12.1

Compare the signature of `mlflow.pyfunc.save_model` in 3.8.2 and 3.12.1. Start with the arguments your application passes by name.

- New named parameters · `uv_project_path`, `uv_groups`, `uv_extras`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.8.2-py3-none-any.whl` and `mlflow_skinny-3.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.8.2-py3-none-any.whl" "mlflow.pyfunc.save_model"
python inspect_ai_wheel.py "mlflow_skinny-3.12.1-py3-none-any.whl" "mlflow.pyfunc.save_model"
```

[PyPI · 3.8.2 · 2026-12-10](https://pypi.org/project/mlflow-skinny/3.8.2/#files) · [PyPI · 3.12.1 · 2026-12-11](https://pypi.org/project/mlflow-skinny/3.12.1/#files)

## A regression check for your project

Take a working 3.8.2 call to `save_model` and repeat it on 3.12.1 with the same arguments. Then pass `uv_project_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.12.1.

[This month in AI](/ai/month/2026-12/)

## Reflections

`mlflow.pyfunc.save_model` gained `uv_project_path` with a default in 3.12.1. I would first replay the call used in 3.8.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlflow.pyfunc.save_model`? What test would tell you whether it still controls `uv_project_path` after the move from 3.8.2 to 3.12.1?

---
title: "mlflow-skinny 3.11.1 · pyfunc.log_model adds the named parameter uv_project_path"
description: "Comparing the 3.10.1 and 3.11.1 Python distributions reveals a change to pyfunc.log_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://pypi.org/project/mlflow-skinny/3.11.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.10.1 和 3.11.1 两份 Python 发行文件，pyfunc.log_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.10.1 with 3.11.1

Compare the signature of `mlflow.pyfunc.log_model` in 3.10.1 and 3.11.1. Start with the arguments your application passes by name.

- New named parameters · `uv_project_path`, `uv_groups`, `uv_extras`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.10.1-py3-none-any.whl` and `mlflow_skinny-3.11.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.10.1-py3-none-any.whl" "mlflow.pyfunc.log_model"
python inspect_ai_wheel.py "mlflow_skinny-3.11.1-py3-none-any.whl" "mlflow.pyfunc.log_model"
```

[PyPI · 3.10.1 · 2026-03-05](https://pypi.org/project/mlflow-skinny/3.10.1/#files) · [PyPI · 3.11.1 · 2026-04-07](https://pypi.org/project/mlflow-skinny/3.11.1/#files)

## A regression check for your project

Take a working 3.10.1 call to `log_model` and repeat it on 3.11.1 with the same arguments. Then pass `uv_project_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.11.1.

[This month in AI](/ai/month/2026-04/)

## Reflections

`mlflow.pyfunc.log_model` gained `uv_project_path` with a default in 3.11.1. I would first replay the call used in 3.10.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlflow.pyfunc.log_model`? What test would tell you whether it still controls `uv_project_path` after the move from 3.10.1 to 3.11.1?

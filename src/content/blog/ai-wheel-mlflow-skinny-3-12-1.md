---
title: "mlflow-skinny 3.12.1 · pyfunc.save_model adds the named parameter uv_project_path"
description: "Comparing the 3.8.2 and 3.12.1 Python distributions reveals a change to pyfunc.save_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/mlflow-skinny/3.12.1/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.8.2 和 3.12.1 两份 Python 发行文件，pyfunc.save_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.8.2 with 3.12.1

Compare the signature of `mlflow.pyfunc.save_model` in 3.8.2 and 3.12.1. Start with the arguments your application passes by name.

- New named parameters · `uv_project_path`, `uv_groups`, `uv_extras`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.8.2-py3-none-any.whl` and `mlflow_skinny-3.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.8.2-py3-none-any.whl" "mlflow.pyfunc.save_model"
python inspect_ai_wheel.py "mlflow_skinny-3.12.1-py3-none-any.whl" "mlflow.pyfunc.save_model"
```

[PyPI · 3.8.2 · 2026-12-10](https://pypi.org/project/mlflow-skinny/3.8.2/#files) · [PyPI · 3.12.1 · 2026-12-11](https://pypi.org/project/mlflow-skinny/3.12.1/#files)

## A regression check for your project

Take a working 3.8.2 call to `save_model` and repeat it on 3.12.1 with the same arguments. Then pass `uv_project_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.12.1.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `uv_project_path` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `save_model` use when you omit `uv_project_path` in 3.12.1? Which observable result would you compare with 3.8.2?

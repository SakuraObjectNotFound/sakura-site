---
title: "mlflow-skinny 3.12.0 · transformers.log_model adds the named parameter base_model_path"
description: "Comparing the 3.11.1 and 3.12.0 Python distributions reveals a change to transformers.log_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-05", "source": "https://pypi.org/project/mlflow-skinny/3.12.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.11.1 和 3.12.0 两份 Python 发行文件，transformers.log_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.11.1 with 3.12.0

Compare the signature of `mlflow.transformers.log_model` in 3.11.1 and 3.12.0. Start with the arguments your application passes by name.

- New named parameters · `base_model_path`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.11.1-py3-none-any.whl` and `mlflow_skinny-3.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.11.1-py3-none-any.whl" "mlflow.transformers.log_model"
python inspect_ai_wheel.py "mlflow_skinny-3.12.0-py3-none-any.whl" "mlflow.transformers.log_model"
```

[PyPI · 3.11.1 · 2026-04-07](https://pypi.org/project/mlflow-skinny/3.11.1/#files) · [PyPI · 3.12.0 · 2026-05-05](https://pypi.org/project/mlflow-skinny/3.12.0/#files)

## A regression check for your project

Take a working 3.11.1 call to `log_model` and repeat it on 3.12.0 with the same arguments. Then pass `base_model_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.12.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `base_model_path` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `log_model` use when you omit `base_model_path` in 3.12.0? Which observable result would you compare with 3.11.1?

---
title: "mlflow-skinny 2.13.3 · pyfunc.log_model adds the named parameter code_paths"
description: "Comparing the 2.11.5 and 2.13.3 Python distributions reveals a change to pyfunc.log_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/mlflow-skinny/2.13.3/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 2.11.5 和 2.13.3 两份 Python 发行文件，pyfunc.log_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlflow.pyfunc.log_model` shows the following differences.

- New named parameters · `code_paths`, `infer_code_paths`, `streamable`, `resources`

## How to check the evidence

The comparison uses `mlflow_skinny-2.11.5-py3-none-any.whl` and `mlflow_skinny-2.13.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.11.5-py3-none-any.whl" "mlflow.pyfunc.log_model"
python inspect_ai_wheel.py "mlflow_skinny-2.13.3-py3-none-any.whl" "mlflow.pyfunc.log_model"
```

[PyPI · 2.11.5 · 2026-09-23](https://pypi.org/project/mlflow-skinny/2.11.5/#files) · [PyPI · 2.13.3 · 2026-09-24](https://pypi.org/project/mlflow-skinny/2.13.3/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `code_paths` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

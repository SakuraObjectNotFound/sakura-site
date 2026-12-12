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
updatedDate: 2026-12-12
---

## Comparing 2.11.5 with 2.13.3

Compare the signature of `mlflow.pyfunc.log_model` in 2.11.5 and 2.13.3. Start with the arguments your application passes by name.

- New named parameters · `code_paths`, `infer_code_paths`, `streamable`, `resources`

## Inspect both wheels

The comparison uses `mlflow_skinny-2.11.5-py3-none-any.whl` and `mlflow_skinny-2.13.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-2.11.5-py3-none-any.whl" "mlflow.pyfunc.log_model"
python inspect_ai_wheel.py "mlflow_skinny-2.13.3-py3-none-any.whl" "mlflow.pyfunc.log_model"
```

[PyPI · 2.11.5 · 2026-09-23](https://pypi.org/project/mlflow-skinny/2.11.5/#files) · [PyPI · 2.13.3 · 2026-09-24](https://pypi.org/project/mlflow-skinny/2.13.3/#files)

## A regression check for your project

Take a working 2.11.5 call to `log_model` and repeat it on 2.13.3 with the same arguments. Then pass `code_paths` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.13.3.

[This month in AI](/ai/month/2026-09/)

## Reflections

`mlflow.pyfunc.log_model` gained `code_paths` with a default in 2.13.3. I would first replay the call used in 2.11.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mlflow.pyfunc.log_model`? What test would tell you whether it still controls `code_paths` after the move from 2.11.5 to 2.13.3?

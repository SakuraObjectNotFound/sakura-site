---
title: "mlflow-skinny 3.15.2 · datasets.get_dataset adds the named parameter version"
description: "Comparing the 3.15.1 and 3.15.2 Python distributions reveals a change to datasets.get_dataset. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/mlflow-skinny/3.15.2/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 mlflow-skinny 的 3.15.1 和 3.15.2 两份 Python 发行文件，datasets.get_dataset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.15.1 with 3.15.2

Compare the signature of `mlflow.genai.datasets.get_dataset` in 3.15.1 and 3.15.2. Start with the arguments your application passes by name.

- New named parameters · `version`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.15.1-py3-none-any.whl` and `mlflow_skinny-3.15.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.15.1-py3-none-any.whl" "mlflow.genai.datasets.get_dataset"
python inspect_ai_wheel.py "mlflow_skinny-3.15.2-py3-none-any.whl" "mlflow.genai.datasets.get_dataset"
```

[PyPI · 3.15.1 · 2026-08-03](https://pypi.org/project/mlflow-skinny/3.15.1/#files) · [PyPI · 3.15.2 · 2026-08-26](https://pypi.org/project/mlflow-skinny/3.15.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `version` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_dataset` use when you omit `version` in 3.15.2? Which observable result would you compare with 3.15.1?

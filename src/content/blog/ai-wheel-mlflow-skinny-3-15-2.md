---
title: "mlflow-skinny 3.15.2 · datasets.get_dataset adds the named parameter version"
description: "This name now answers roll call in the signature. mlflow-skinny 3.15.2 adds version to the named parameters of datasets.get_dataset compared with 3.15.1."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/mlflow-skinny/3.15.2/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "这个名字终于能在签名里点到了。mlflow-skinny 3.15.1 → 3.15.2，datasets.get_dataset 新增显式参数 version。"
updatedDate: 2026-12-12
---

## Comparing 3.15.1 with 3.15.2

Compare the signature of `mlflow.genai.datasets.get_dataset` in 3.15.1 and 3.15.2. Start with the arguments your application passes by name.

- New named parameters · `version`

## Inspect both wheels

The comparison uses `mlflow_skinny-3.15.1-py3-none-any.whl` and `mlflow_skinny-3.15.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.15.1-py3-none-any.whl" "mlflow.genai.datasets.get_dataset"
python inspect_ai_wheel.py "mlflow_skinny-3.15.2-py3-none-any.whl" "mlflow.genai.datasets.get_dataset"
```

[PyPI · 3.15.1 · 2026-08-03](https://pypi.org/project/mlflow-skinny/3.15.1/#files) · [PyPI · 3.15.2 · 2026-08-26](https://pypi.org/project/mlflow-skinny/3.15.2/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`mlflow.genai.datasets.get_dataset` gained `version` with a default in 3.15.2. I would first replay the call used in 3.15.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_dataset` use when you omit `version` in 3.15.2? Which observable result would you compare with 3.15.1?

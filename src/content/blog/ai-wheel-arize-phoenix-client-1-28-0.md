---
title: "arize-phoenix-client 1.28.0 · Datasets.create_dataset adds the named parameter span_id_key"
description: "Compare Datasets.create_dataset in arize-phoenix-client 1.27.2 and 1.28.0. The newer signature names span_id_key explicitly. It’s on the nameplate now. Did your old code ever pass it?"
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/arize-phoenix-client/1.28.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "从 arize-phoenix-client 1.27.2 升到 1.28.0，span_id_key 出现在 Datasets.create_dataset 的显式形参里。新版把名字写在明处了，旧代码传过它吗？"
updatedDate: 2026-12-12
---

## Comparing 1.27.2 with 1.28.0

Compare the signature of `phoenix.client.resources.datasets.Datasets.create_dataset` in 1.27.2 and 1.28.0. Start with the arguments your application passes by name.

- New named parameters · `span_id_key`

## Inspect both wheels

The comparison uses `arize_phoenix_client-1.27.2-py3-none-any.whl` and `arize_phoenix_client-1.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-1.27.2-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
python inspect_ai_wheel.py "arize_phoenix_client-1.28.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
```

[PyPI · 1.27.2 · 2026-01-08](https://pypi.org/project/arize-phoenix-client/1.27.2/#files) · [PyPI · 1.28.0 · 2026-01-21](https://pypi.org/project/arize-phoenix-client/1.28.0/#files)

## A regression check for your project

Take a working 1.27.2 call to `create_dataset` and repeat it on 1.28.0 with the same arguments. Then pass `span_id_key` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.28.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

`phoenix.client.resources.datasets.Datasets.create_dataset` gained `span_id_key` with a default in 1.28.0. I would first replay the call used in 1.27.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `create_dataset` use when you omit `span_id_key` in 1.28.0? Which observable result would you compare with 1.27.2?

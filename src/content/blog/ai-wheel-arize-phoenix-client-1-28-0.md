---
title: "arize-phoenix-client 1.28.0 · Datasets.create_dataset adds the named parameter span_id_key"
description: "Comparing the 1.27.2 and 1.28.0 Python distributions reveals a change to Datasets.create_dataset. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-21", "source": "https://pypi.org/project/arize-phoenix-client/1.28.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 1.27.2 和 1.28.0 两份 Python 发行文件，Datasets.create_dataset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.27.2 with 1.28.0

Compare the signature of `phoenix.client.resources.datasets.Datasets.create_dataset` in 1.27.2 and 1.28.0. Start with the arguments your application passes by name.

- New named parameters · `span_id_key`

## Inspect both wheels

The comparison uses `arize_phoenix_client-1.27.2-py3-none-any.whl` and `arize_phoenix_client-1.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-1.27.2-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
python inspect_ai_wheel.py "arize_phoenix_client-1.28.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
```

[PyPI · 1.27.2 · 2026-01-08](https://pypi.org/project/arize-phoenix-client/1.27.2/#files) · [PyPI · 1.28.0 · 2026-01-21](https://pypi.org/project/arize-phoenix-client/1.28.0/#files)

## A regression check for your project

Take a working 1.27.2 call to `create_dataset` and repeat it on 1.28.0 with the same arguments. Then pass `span_id_key` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.28.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `span_id_key` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_dataset` use when you omit `span_id_key` in 1.28.0? Which observable result would you compare with 1.27.2?

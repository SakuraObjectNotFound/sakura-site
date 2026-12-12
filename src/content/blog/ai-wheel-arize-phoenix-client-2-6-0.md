---
title: "arize-phoenix-client 2.6.0 · Datasets.create_dataset adds the named parameter split_key"
description: "Comparing the 2.5.0 and 2.6.0 Python distributions reveals a change to Datasets.create_dataset. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/arize-phoenix-client/2.6.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 2.5.0 和 2.6.0 两份 Python 发行文件，Datasets.create_dataset 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `phoenix.client.resources.datasets.Datasets.create_dataset` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `split_key`, `example_id_key`

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.5.0-py3-none-any.whl` and `arize_phoenix_client-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.5.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
python inspect_ai_wheel.py "arize_phoenix_client-2.6.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
```

[PyPI · 2.5.0 · 2026-04-25](https://pypi.org/project/arize-phoenix-client/2.5.0/#files) · [PyPI · 2.6.0 · 2026-04-29](https://pypi.org/project/arize-phoenix-client/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `create_dataset` and repeat it on 2.6.0 with the same arguments. Then pass `split_key` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `split_key` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `create_dataset` use when you omit `split_key` in 2.6.0? Which observable result would you compare with 2.5.0?

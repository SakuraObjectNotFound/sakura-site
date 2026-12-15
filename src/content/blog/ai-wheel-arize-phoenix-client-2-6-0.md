---
title: "arize-phoenix-client 2.6.0 · Datasets.create_dataset adds the named parameter split_key"
description: "Wrote your own list of allowed arguments? Time to dust it off. Compare Datasets.create_dataset in arize-phoenix-client 2.5.0 and 2.6.0. The newer signature names split_key explicitly."
pubDate: 2026-04-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-29", "source": "https://pypi.org/project/arize-phoenix-client/2.6.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。从 arize-phoenix-client 2.5.0 升到 2.6.0，split_key 出现在 Datasets.create_dataset 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.5.0 with 2.6.0

Compare the signature of `phoenix.client.resources.datasets.Datasets.create_dataset` in 2.5.0 and 2.6.0. Start with the arguments your application passes by name.

- New named parameters · `split_key`, `example_id_key`

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.5.0-py3-none-any.whl` and `arize_phoenix_client-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.5.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
python inspect_ai_wheel.py "arize_phoenix_client-2.6.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
```

[PyPI · 2.5.0 · 2026-04-25](https://pypi.org/project/arize-phoenix-client/2.5.0/#files) · [PyPI · 2.6.0 · 2026-04-29](https://pypi.org/project/arize-phoenix-client/2.6.0/#files)

## A regression check for your project

Take a working 2.5.0 call to `create_dataset` and repeat it on 2.6.0 with the same arguments. Then pass `split_key` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.6.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

`phoenix.client.resources.datasets.Datasets.create_dataset` gained `split_key` with a default in 2.6.0. I would first replay the call used in 2.5.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `phoenix.client.resources.datasets.Datasets.create_dataset`? What test would tell you whether it still controls `split_key` after the move from 2.5.0 to 2.6.0?

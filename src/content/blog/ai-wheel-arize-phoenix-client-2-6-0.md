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
---

## What changed in the distributions

The definition of `phoenix.client.resources.datasets.Datasets.create_dataset` shows the following differences.

- New named parameters · `split_key`, `example_id_key`

## How to check the evidence

The comparison uses `arize_phoenix_client-2.5.0-py3-none-any.whl` and `arize_phoenix_client-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.5.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
python inspect_ai_wheel.py "arize_phoenix_client-2.6.0-py3-none-any.whl" "phoenix.client.resources.datasets.Datasets.create_dataset"
```

[PyPI · 2.5.0 · 2026-04-25](https://pypi.org/project/arize-phoenix-client/2.5.0/#files) · [PyPI · 2.6.0 · 2026-04-29](https://pypi.org/project/arize-phoenix-client/2.6.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `split_key` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?

---
title: "huggingface-hub 1.12.0 · HfApi.list_buckets adds the named parameter search"
description: "Comparing the 1.11.0 and 1.12.0 Python distributions reveals a change to HfApi.list_buckets. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-24", "source": "https://pypi.org/project/huggingface-hub/1.12.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 1.11.0 和 1.12.0 两份 Python 发行文件，HfApi.list_buckets 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `huggingface_hub.hf_api.HfApi.list_buckets` shows the following differences.

- New named parameters · `search`

## How to check the evidence

The comparison uses `huggingface_hub-1.11.0-py3-none-any.whl` and `huggingface_hub-1.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.11.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_buckets"
python inspect_ai_wheel.py "huggingface_hub-1.12.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.list_buckets"
```

[PyPI · 1.11.0 · 2026-04-16](https://pypi.org/project/huggingface-hub/1.11.0/#files) · [PyPI · 1.12.0 · 2026-04-24](https://pypi.org/project/huggingface-hub/1.12.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `search` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?

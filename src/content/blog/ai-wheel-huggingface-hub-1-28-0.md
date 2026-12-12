---
title: "huggingface-hub 1.28.0 · HfApi.update_inference_endpoint adds the named parameter tensor_parallel_size"
description: "Comparing the 1.27.0 and 1.28.0 Python distributions reveals a change to HfApi.update_inference_endpoint. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/huggingface-hub/1.28.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 1.27.0 和 1.28.0 两份 Python 发行文件，HfApi.update_inference_endpoint 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `huggingface_hub.hf_api.HfApi.update_inference_endpoint` shows the following differences.

- New named parameters · `tensor_parallel_size`, `data_parallel_size`

## How to check the evidence

The comparison uses `huggingface_hub-1.27.0-py3-none-any.whl` and `huggingface_hub-1.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.27.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
python inspect_ai_wheel.py "huggingface_hub-1.28.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.update_inference_endpoint"
```

[PyPI · 1.27.0 · 2026-08-07](https://pypi.org/project/huggingface-hub/1.27.0/#files) · [PyPI · 1.28.0 · 2026-08-18](https://pypi.org/project/huggingface-hub/1.28.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `tensor_parallel_size` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?

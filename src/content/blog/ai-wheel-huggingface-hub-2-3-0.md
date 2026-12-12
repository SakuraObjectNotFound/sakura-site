---
title: "huggingface-hub 2.3.0 · HfApi.accept_access_request adds the named parameter request_id"
description: "Comparing the 2.2.0 and 2.3.0 Python distributions reveals a change to HfApi.accept_access_request. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-23", "source": "https://pypi.org/project/huggingface-hub/2.3.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 2.2.0 和 2.3.0 两份 Python 发行文件，HfApi.accept_access_request 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `huggingface_hub.hf_api.HfApi.accept_access_request` shows the following differences.

- New named parameters · `request_id`
- Names formerly required in the definition · `user`

## How to check the evidence

The comparison uses `huggingface_hub-2.2.0-py3-none-any.whl` and `huggingface_hub-2.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-2.2.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.accept_access_request"
python inspect_ai_wheel.py "huggingface_hub-2.3.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.accept_access_request"
```

[PyPI · 2.2.0 · 2026-10-08](https://pypi.org/project/huggingface-hub/2.2.0/#files) · [PyPI · 2.3.0 · 2026-10-23](https://pypi.org/project/huggingface-hub/2.3.0/#files)

## A regression exercise for the application

Keep an empty result and a two-page result as local fixtures. Capture item counts, ordering and the stop condition.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `request_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

When page two is empty, which signal tells the caller to stop?

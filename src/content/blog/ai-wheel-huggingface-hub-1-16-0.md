---
title: "huggingface-hub 1.16.0 · HfApi.fetch_job_logs adds the named parameter tail"
description: "Comparing the 1.15.0 and 1.16.0 Python distributions reveals a change to HfApi.fetch_job_logs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://pypi.org/project/huggingface-hub/1.16.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 1.15.0 和 1.16.0 两份 Python 发行文件，HfApi.fetch_job_logs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `huggingface_hub.hf_api.HfApi.fetch_job_logs` shows the following differences.

- New named parameters · `tail`

## How to check the evidence

The comparison uses `huggingface_hub-1.15.0-py3-none-any.whl` and `huggingface_hub-1.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.15.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.fetch_job_logs"
python inspect_ai_wheel.py "huggingface_hub-1.16.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.fetch_job_logs"
```

[PyPI · 1.15.0 · 2026-05-15](https://pypi.org/project/huggingface-hub/1.15.0/#files) · [PyPI · 1.16.0 · 2026-05-21](https://pypi.org/project/huggingface-hub/1.16.0/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `tail` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?

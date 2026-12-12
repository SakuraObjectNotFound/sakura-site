---
title: "huggingface-hub 1.3.0 · HfApi.run_uv_job drops the named parameter _repo"
description: "Comparing the 1.2.4 and 1.3.0 Python distributions reveals a change to HfApi.run_uv_job. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-09", "source": "https://pypi.org/project/huggingface-hub/1.3.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 1.2.4 和 1.3.0 两份 Python 发行文件，HfApi.run_uv_job 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `huggingface_hub.hf_api.HfApi.run_uv_job` shows the following differences.

- Names found only in the earlier definition · `_repo`

## How to check the evidence

The comparison uses `huggingface_hub-1.2.4-py3-none-any.whl` and `huggingface_hub-1.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.2.4-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_uv_job"
python inspect_ai_wheel.py "huggingface_hub-1.3.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_uv_job"
```

[PyPI · 1.2.4 · 2026-01-06](https://pypi.org/project/huggingface-hub/1.2.4/#files) · [PyPI · 1.3.0 · 2026-01-09](https://pypi.org/project/huggingface-hub/1.3.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `_repo` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

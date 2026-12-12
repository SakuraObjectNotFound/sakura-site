---
title: "huggingface-hub 2.6.0 · HfApi.run_job adds the named parameter scheduling_timeout"
description: "Comparing the 2.5.0 and 2.6.0 Python distributions reveals a change to HfApi.run_job. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/huggingface-hub/2.6.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 2.5.0 和 2.6.0 两份 Python 发行文件，HfApi.run_job 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `huggingface_hub.hf_api.HfApi.run_job` shows the following differences.

- New named parameters · `scheduling_timeout`

## How to check the evidence

The comparison uses `huggingface_hub-2.5.0-py3-none-any.whl` and `huggingface_hub-2.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-2.5.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-2.6.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 2.5.0 · 2026-11-26](https://pypi.org/project/huggingface-hub/2.5.0/#files) · [PyPI · 2.6.0 · 2026-12-04](https://pypi.org/project/huggingface-hub/2.6.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `scheduling_timeout` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

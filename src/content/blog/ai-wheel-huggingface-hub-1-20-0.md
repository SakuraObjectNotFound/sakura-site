---
title: "huggingface-hub 1.20.0 · HfApi.run_job adds the named parameter ssh"
description: "Comparing the 1.19.0 and 1.20.0 Python distributions reveals a change to HfApi.run_job. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://pypi.org/project/huggingface-hub/1.20.0/#files", "publisher": "huggingface-hub · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 huggingface-hub 的 1.19.0 和 1.20.0 两份 Python 发行文件，HfApi.run_job 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.19.0 with 1.20.0

Compare the signature of `huggingface_hub.hf_api.HfApi.run_job` in 1.19.0 and 1.20.0. Start with the arguments your application passes by name.

- New named parameters · `ssh`

## Inspect both wheels

The comparison uses `huggingface_hub-1.19.0-py3-none-any.whl` and `huggingface_hub-1.20.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "huggingface_hub-1.19.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
python inspect_ai_wheel.py "huggingface_hub-1.20.0-py3-none-any.whl" "huggingface_hub.hf_api.HfApi.run_job"
```

[PyPI · 1.19.0 · 2026-06-11](https://pypi.org/project/huggingface-hub/1.19.0/#files) · [PyPI · 1.20.0 · 2026-06-18](https://pypi.org/project/huggingface-hub/1.20.0/#files)

## A regression check for your project

Take a working 1.19.0 call to `run_job` and repeat it on 1.20.0 with the same arguments. Then pass `ssh` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.20.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `ssh` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `run_job` use when you omit `ssh` in 1.20.0? Which observable result would you compare with 1.19.0?

---
title: "trl 1.11.0 · VLLMClient.chat adds the named parameter max_concurrent_requests"
description: "Comparing the 1.10.0 and 1.11.0 Python distributions reveals a change to VLLMClient.chat. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/trl/1.11.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.10.0 和 1.11.0 两份 Python 发行文件，VLLMClient.chat 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `trl.generation.vllm_client.VLLMClient.chat` shows the following differences.

- New named parameters · `max_concurrent_requests`

## How to check the evidence

The comparison uses `trl-1.10.0-py3-none-any.whl` and `trl-1.11.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.10.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
python inspect_ai_wheel.py "trl-1.11.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
```

[PyPI · 1.10.0 · 2026-08-13](https://pypi.org/project/trl/1.10.0/#files) · [PyPI · 1.11.0 · 2026-08-26](https://pypi.org/project/trl/1.11.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `max_concurrent_requests` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

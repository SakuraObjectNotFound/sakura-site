---
title: "unsloth-zoo 2026.2.1 · vllm_utils.load_lora adds the named parameter lora_request_id"
description: "Comparing the 2026.1.4 and 2026.2.1 Python distributions reveals a change to vllm_utils.load_lora. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/unsloth-zoo/2026.2.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.1.4 和 2026.2.1 两份 Python 发行文件，vllm_utils.load_lora 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `unsloth_zoo.vllm_utils.load_lora` shows the following differences.

- New named parameters · `lora_request_id`

## How to check the evidence

The comparison uses `unsloth_zoo-2026.1.4-py3-none-any.whl` and `unsloth_zoo-2026.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.1.4-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
```

[PyPI · 2026.1.4 · 2026-01-22](https://pypi.org/project/unsloth-zoo/2026.1.4/#files) · [PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `lora_request_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?

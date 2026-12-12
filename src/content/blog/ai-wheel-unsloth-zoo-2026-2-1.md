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
updatedDate: 2026-12-12
---

## Comparing 2026.1.4 with 2026.2.1

Compare the signature of `unsloth_zoo.vllm_utils.load_lora` in 2026.1.4 and 2026.2.1. Start with the arguments your application passes by name.

- New named parameters · `lora_request_id`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.1.4-py3-none-any.whl` and `unsloth_zoo-2026.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.1.4-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
```

[PyPI · 2026.1.4 · 2026-01-22](https://pypi.org/project/unsloth-zoo/2026.1.4/#files) · [PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files)

## A regression check for your project

Take a working 2026.1.4 call to `load_lora` and repeat it on 2026.2.1 with the same arguments. Then pass `lora_request_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.2.1.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `lora_request_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_lora` use when you omit `lora_request_id` in 2026.2.1? Which observable result would you compare with 2026.1.4?

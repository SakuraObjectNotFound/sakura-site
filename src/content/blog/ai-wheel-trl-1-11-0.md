---
title: "trl 1.11.0 · VLLMClient.chat adds the named parameter max_concurrent_requests"
description: "Another named slot. Does your call actually need to fill it? trl 1.11.0 adds max_concurrent_requests to the named parameters of VLLMClient.chat compared with 1.10.0."
pubDate: 2026-08-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-26", "source": "https://pypi.org/project/trl/1.11.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "签名变长了一点，调用时要不要多写一项？trl 1.10.0 → 1.11.0，VLLMClient.chat 新增显式参数 max_concurrent_requests。"
updatedDate: 2026-12-12
---

## Comparing 1.10.0 with 1.11.0

Compare the signature of `trl.generation.vllm_client.VLLMClient.chat` in 1.10.0 and 1.11.0. Start with the arguments your application passes by name.

- New named parameters · `max_concurrent_requests`

## Inspect both wheels

The comparison uses `trl-1.10.0-py3-none-any.whl` and `trl-1.11.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "trl-1.10.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
python inspect_ai_wheel.py "trl-1.11.0-py3-none-any.whl" "trl.generation.vllm_client.VLLMClient.chat"
```

[PyPI · 1.10.0 · 2026-08-13](https://pypi.org/project/trl/1.10.0/#files) · [PyPI · 1.11.0 · 2026-08-26](https://pypi.org/project/trl/1.11.0/#files)

## A regression check for your project

Take a working 1.10.0 call to `chat` and repeat it on 1.11.0 with the same arguments. Then pass `max_concurrent_requests` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.11.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`trl.generation.vllm_client.VLLMClient.chat` gained `max_concurrent_requests` with a default in 1.11.0. I would first replay the call used in 1.10.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `chat` use when you omit `max_concurrent_requests` in 1.11.0? Which observable result would you compare with 1.10.0?

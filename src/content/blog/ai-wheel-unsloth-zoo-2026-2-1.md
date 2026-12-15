---
title: "unsloth-zoo 2026.2.1 · vllm_utils.load_lora adds the named parameter lora_request_id"
description: "A quick code review puzzle. Which entry just got a name tag? vllm_utils.load_lora names lora_request_id explicitly in unsloth-zoo 2026.2.1. The 2026.1.4 signature leaves it off the list."
pubDate: 2026-02-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-10", "source": "https://pypi.org/project/unsloth-zoo/2026.2.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？vllm_utils.load_lora 在 unsloth-zoo 2026.2.1 明列了 lora_request_id，2026.1.4 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 2026.1.4 with 2026.2.1

Compare the signature of `unsloth_zoo.vllm_utils.load_lora` in 2026.1.4 and 2026.2.1. Start with the arguments your application passes by name.

- New named parameters · `lora_request_id`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.1.4-py3-none-any.whl` and `unsloth_zoo-2026.2.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.1.4-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
python inspect_ai_wheel.py "unsloth_zoo-2026.2.1-py3-none-any.whl" "unsloth_zoo.vllm_utils.load_lora"
```

[PyPI · 2026.1.4 · 2026-01-22](https://pypi.org/project/unsloth-zoo/2026.1.4/#files) · [PyPI · 2026.2.1 · 2026-02-10](https://pypi.org/project/unsloth-zoo/2026.2.1/#files)

## A regression check for your project

Take a working 2026.1.4 call to `load_lora` and repeat it on 2026.2.1 with the same arguments. Then pass `lora_request_id` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.2.1.

[This month in AI](/ai/month/2026-02/)

## Reflections

`unsloth_zoo.vllm_utils.load_lora` gained `lora_request_id` with a default in 2026.2.1. I would first replay the call used in 2026.1.4, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_lora` use when you omit `lora_request_id` in 2026.2.1? Which observable result would you compare with 2026.1.4?

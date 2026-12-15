---
title: "safetensors 0.8.0 · torch.load_model adds the named parameter backend"
description: "safetensors 0.8.0 adds backend to the named parameters of torch.load_model compared with 0.7.0. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://pypi.org/project/safetensors/0.8.0/#files", "publisher": "safetensors · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "safetensors 0.7.0 → 0.8.0，torch.load_model 新增显式参数 backend。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 0.7.0 with 0.8.0

Compare the signature of `safetensors.torch.load_model` in 0.7.0 and 0.8.0. Start with the arguments your application passes by name.

- New named parameters · `backend`

## Inspect both wheels

The comparison uses `safetensors-0.7.0-cp38-abi3-win32.whl` and `safetensors-0.8.0-cp310-abi3-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "safetensors-0.7.0-cp38-abi3-win32.whl" "safetensors.torch.load_model"
python inspect_ai_wheel.py "safetensors-0.8.0-cp310-abi3-win_arm64.whl" "safetensors.torch.load_model"
```

[PyPI · 0.7.0 · 2025-11-19](https://pypi.org/project/safetensors/0.7.0/#files) · [PyPI · 0.8.0 · 2026-06-09](https://pypi.org/project/safetensors/0.8.0/#files)

## A regression check for your project

Take a working 0.7.0 call to `load_model` and repeat it on 0.8.0 with the same arguments. Then pass `backend` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.8.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

`safetensors.torch.load_model` gained `backend` with a default in 0.8.0. I would first replay the call used in 0.7.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `load_model` use when you omit `backend` in 0.8.0? Which observable result would you compare with 0.7.0?

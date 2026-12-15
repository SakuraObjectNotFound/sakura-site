---
title: "accelerate 1.13.0 · fsdp_utils.fsdp2_load_full_state_dict adds the named parameter cpu_offload"
description: "Is your wrapper still reading the old script? Compare fsdp_utils.fsdp2_load_full_state_dict in accelerate 1.12.0 and 1.13.0. The newer signature names cpu_offload explicitly."
pubDate: 2026-03-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-04", "source": "https://pypi.org/project/accelerate/1.13.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "包装函数还背着旧台词吗？从 accelerate 1.12.0 升到 1.13.0，cpu_offload 出现在 fsdp_utils.fsdp2_load_full_state_dict 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 1.12.0 with 1.13.0

Compare the signature of `accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict` in 1.12.0 and 1.13.0. Start with the arguments your application passes by name.

- New named parameters · `cpu_offload`

## Inspect both wheels

The comparison uses `accelerate-1.12.0-py3-none-any.whl` and `accelerate-1.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "accelerate-1.12.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict"
python inspect_ai_wheel.py "accelerate-1.13.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict"
```

[PyPI · 1.12.0 · 2025-11-21](https://pypi.org/project/accelerate/1.12.0/#files) · [PyPI · 1.13.0 · 2026-03-04](https://pypi.org/project/accelerate/1.13.0/#files)

## A regression check for your project

Take a working 1.12.0 call to `fsdp2_load_full_state_dict` and repeat it on 1.13.0 with the same arguments. Then pass `cpu_offload` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.13.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict` gained `cpu_offload` with a default in 1.13.0. I would first replay the call used in 1.12.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `fsdp2_load_full_state_dict` use when you omit `cpu_offload` in 1.13.0? Which observable result would you compare with 1.12.0?

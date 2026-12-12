---
title: "accelerate 1.13.0 · fsdp_utils.fsdp2_load_full_state_dict adds the named parameter cpu_offload"
description: "Comparing the 1.12.0 and 1.13.0 Python distributions reveals a change to fsdp_utils.fsdp2_load_full_state_dict. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-04", "source": "https://pypi.org/project/accelerate/1.13.0/#files", "publisher": "accelerate · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 accelerate 的 1.12.0 和 1.13.0 两份 Python 发行文件，fsdp_utils.fsdp2_load_full_state_dict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.12.0 with 1.13.0

Compare the signature of `accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict` in 1.12.0 and 1.13.0. Start with the arguments your application passes by name.

- New named parameters · `cpu_offload`

## Inspect both wheels

The comparison uses `accelerate-1.12.0-py3-none-any.whl` and `accelerate-1.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "accelerate-1.12.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict"
python inspect_ai_wheel.py "accelerate-1.13.0-py3-none-any.whl" "accelerate.utils.fsdp_utils.fsdp2_load_full_state_dict"
```

[PyPI · 1.12.0 · 2025-11-21](https://pypi.org/project/accelerate/1.12.0/#files) · [PyPI · 1.13.0 · 2026-03-04](https://pypi.org/project/accelerate/1.13.0/#files)

## A regression check for your project

Take a working 1.12.0 call to `fsdp2_load_full_state_dict` and repeat it on 1.13.0 with the same arguments. Then pass `cpu_offload` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.13.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `cpu_offload` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `fsdp2_load_full_state_dict` use when you omit `cpu_offload` in 1.13.0? Which observable result would you compare with 1.12.0?

---
title: "trl 1.7.0 · utils.patch_chunked_lm_head adds the named parameter output_router_logits"
description: "Comparing the 1.6.0 and 1.7.0 Python distributions reveals a change to utils.patch_chunked_lm_head. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://pypi.org/project/trl/1.7.0/#files", "publisher": "trl · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 trl 的 1.6.0 和 1.7.0 两份 Python 发行文件，utils.patch_chunked_lm_head 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.6.0 with 1.7.0

Compare the signature of `trl.trainer.utils.patch_chunked_lm_head` in 1.6.0 and 1.7.0. Start with the arguments your application passes by name.

- New named parameters · `output_router_logits`

## Inspect both wheels

The comparison uses `trl-1.6.0-py3-none-any.whl` and `trl-1.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trl-1.6.0-py3-none-any.whl" "trl.trainer.utils.patch_chunked_lm_head"
python inspect_ai_wheel.py "trl-1.7.0-py3-none-any.whl" "trl.trainer.utils.patch_chunked_lm_head"
```

[PyPI · 1.6.0 · 2026-06-11](https://pypi.org/project/trl/1.6.0/#files) · [PyPI · 1.7.0 · 2026-06-25](https://pypi.org/project/trl/1.7.0/#files)

## A regression check for your project

Take a working 1.6.0 call to `patch_chunked_lm_head` and repeat it on 1.7.0 with the same arguments. Then pass `output_router_logits` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.7.0.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `output_router_logits` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `patch_chunked_lm_head` use when you omit `output_router_logits` in 1.7.0? Which observable result would you compare with 1.6.0?

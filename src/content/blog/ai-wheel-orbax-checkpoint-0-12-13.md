---
title: "orbax-checkpoint 0.12.13 · test_utils.is_compression_used adds the named parameter expected_codec"
description: "Comparing the 0.12.12 and 0.12.13 Python distributions reveals a change to test_utils.is_compression_used. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/orbax-checkpoint/0.12.13/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 orbax-checkpoint 的 0.12.12 和 0.12.13 两份 Python 发行文件，test_utils.is_compression_used 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.12 with 0.12.13

Compare the signature of `orbax.checkpoint.test_utils.is_compression_used` in 0.12.12 and 0.12.13. Start with the arguments your application passes by name.

- New named parameters · `expected_codec`

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.12.12-py3-none-any.whl` and `orbax_checkpoint-0.12.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.12.12-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
python inspect_ai_wheel.py "orbax_checkpoint-0.12.13-py3-none-any.whl" "orbax.checkpoint.test_utils.is_compression_used"
```

[PyPI · 0.12.12 · 2026-11-19](https://pypi.org/project/orbax-checkpoint/0.12.12/#files) · [PyPI · 0.12.13 · 2026-11-30](https://pypi.org/project/orbax-checkpoint/0.12.13/#files)

## A regression check for your project

Take a working 0.12.12 call to `is_compression_used` and repeat it on 0.12.13 with the same arguments. Then pass `expected_codec` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.12.13.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `expected_codec` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `is_compression_used` use when you omit `expected_codec` in 0.12.13? Which observable result would you compare with 0.12.12?

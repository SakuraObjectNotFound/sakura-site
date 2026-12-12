---
title: "unsloth-zoo 2026.7.7 · utils.iterate_training_batches adds the named parameter require_replayable"
description: "Comparing the 2026.7.6 and 2026.7.7 Python distributions reveals a change to utils.iterate_training_batches. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-29", "source": "https://pypi.org/project/unsloth-zoo/2026.7.7/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.7.6 和 2026.7.7 两份 Python 发行文件，utils.iterate_training_batches 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2026.7.6 with 2026.7.7

Compare the signature of `unsloth_zoo.mlx.utils.iterate_training_batches` in 2026.7.6 and 2026.7.7. Start with the arguments your application passes by name.

- New named parameters · `require_replayable`, `response_mask_fn`, `repeat`, `distributed_pad_mode`, `expected_rows_per_pass`, `length_window_batches`, `prefetch_batches`, `prefetch_skip_batches`, `prefetch_control`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.7.6-py3-none-any.whl` and `unsloth_zoo-2026.7.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.7.6-py3-none-any.whl" "unsloth_zoo.mlx.utils.iterate_training_batches"
python inspect_ai_wheel.py "unsloth_zoo-2026.7.7-py3-none-any.whl" "unsloth_zoo.mlx.utils.iterate_training_batches"
```

[PyPI · 2026.7.6 · 2026-07-23](https://pypi.org/project/unsloth-zoo/2026.7.6/#files) · [PyPI · 2026.7.7 · 2026-07-29](https://pypi.org/project/unsloth-zoo/2026.7.7/#files)

## A regression check for your project

Take a working 2026.7.6 call to `iterate_training_batches` and repeat it on 2026.7.7 with the same arguments. Then pass `require_replayable` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.7.7.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `require_replayable` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `iterate_training_batches` use when you omit `require_replayable` in 2026.7.7? Which observable result would you compare with 2026.7.6?

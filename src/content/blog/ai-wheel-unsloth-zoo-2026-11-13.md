---
title: "unsloth-zoo 2026.11.13 · generate.prefill_image_prompt adds the named parameter progress"
description: "Comparing the 2026.11.12 and 2026.11.13 Python distributions reveals a change to generate.prefill_image_prompt. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/unsloth-zoo/2026.11.13/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.11.12 和 2026.11.13 两份 Python 发行文件，generate.prefill_image_prompt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `unsloth_zoo.mlx.generate.prefill_image_prompt` shows the following differences.

- New named parameters · `progress`

## How to check the evidence

The comparison uses `unsloth_zoo-2026.11.12-py3-none-any.whl` and `unsloth_zoo-2026.11.13-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.11.12-py3-none-any.whl" "unsloth_zoo.mlx.generate.prefill_image_prompt"
python inspect_ai_wheel.py "unsloth_zoo-2026.11.13-py3-none-any.whl" "unsloth_zoo.mlx.generate.prefill_image_prompt"
```

[PyPI · 2026.11.12 · 2026-11-25](https://pypi.org/project/unsloth-zoo/2026.11.12/#files) · [PyPI · 2026.11.13 · 2026-11-30](https://pypi.org/project/unsloth-zoo/2026.11.13/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `progress` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

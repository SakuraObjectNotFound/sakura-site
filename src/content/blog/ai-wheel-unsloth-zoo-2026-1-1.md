---
title: "unsloth-zoo 2026.1.1 · gradient_checkpointing.reset_unsloth_gradient_checkpointing_buffers appears in the wheel"
description: "A comparison of unsloth-zoo 2025.12.8 and 2026.1.1 locates a change at gradient_checkpointing.reset_unsloth_gradient_checkpointing_buffers. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-01-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-04", "source": "https://pypi.org/project/unsloth-zoo/2026.1.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 unsloth-zoo 2025.12.8 与 2026.1.1 的 Python 源文件，本次记录定位到 gradient_checkpointing.reset_unsloth_gradient_checkpointing_buffers。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `unsloth_zoo.gradient_checkpointing.reset_unsloth_gradient_checkpointing_buffers` in 2026.1.1. The corresponding path in the other wheel has no matching definition.

The definition declares no named argument beyond the instance or class.

## How to check the evidence

The comparison uses `unsloth_zoo-2025.12.8-py3-none-any.whl` and `unsloth_zoo-2026.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2025.12.8-py3-none-any.whl" "unsloth_zoo.gradient_checkpointing.reset_unsloth_gradient_checkpointing_buffers"
python inspect_ai_wheel.py "unsloth_zoo-2026.1.1-py3-none-any.whl" "unsloth_zoo.gradient_checkpointing.reset_unsloth_gradient_checkpointing_buffers"
```

[PyPI · 2025.12.8 · 2026-01-02](https://pypi.org/project/unsloth-zoo/2025.12.8/#files) · [PyPI · 2026.1.1 · 2026-01-04](https://pypi.org/project/unsloth-zoo/2026.1.1/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would look up references to `reset_unsloth_gradient_checkpointing_buffers` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

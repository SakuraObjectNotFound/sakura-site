---
title: "timm 1.0.32 · EMO.set_grad_checkpointing appears in the wheel"
description: "A comparison of timm 1.0.31 and 1.0.32 locates a change at EMO.set_grad_checkpointing. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://pypi.org/project/timm/1.0.32/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 timm 1.0.31 与 1.0.32 的 Python 源文件，本次记录定位到 EMO.set_grad_checkpointing。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `timm.models.emo.EMO.set_grad_checkpointing` in 1.0.32. The corresponding path in the other wheel has no matching definition.

Named parameters: `enable`

## How to check the evidence

The comparison uses `timm-1.0.31-py3-none-any.whl` and `timm-1.0.32-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
python inspect_ai_wheel.py "timm-1.0.32-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
```

[PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files) · [PyPI · 1.0.32 · 2026-12-08](https://pypi.org/project/timm/1.0.32/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `set_grad_checkpointing` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

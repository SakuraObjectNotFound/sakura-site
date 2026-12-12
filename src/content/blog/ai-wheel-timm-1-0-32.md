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
updatedDate: 2026-12-12
---

## Comparing 1.0.31 with 1.0.32

The inspected source contains a definition for `timm.models.emo.EMO.set_grad_checkpointing` in 1.0.32. The corresponding path in the other wheel has no matching definition.

Named parameters: `enable`

## Inspect both wheels

The comparison uses `timm-1.0.31-py3-none-any.whl` and `timm-1.0.32-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.31-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
python inspect_ai_wheel.py "timm-1.0.32-py3-none-any.whl" "timm.models.emo.EMO.set_grad_checkpointing"
```

[PyPI · 1.0.31 · 2026-11-03](https://pypi.org/project/timm/1.0.31/#files) · [PyPI · 1.0.32 · 2026-12-08](https://pypi.org/project/timm/1.0.32/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `set_grad_checkpointing`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `set_grad_checkpointing` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.0.31 and 1.0.32, where should it check whether `set_grad_checkpointing` is available?

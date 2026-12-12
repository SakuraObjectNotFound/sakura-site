---
title: "ultralytics 8.4.233 · comet.on_pretrain_routine_end appears in the wheel"
description: "A comparison of ultralytics 8.4.232 and 8.4.233 locates a change at comet.on_pretrain_routine_end. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-12-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-10", "source": "https://pypi.org/project/ultralytics/8.4.233/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 ultralytics 8.4.232 与 8.4.233 的 Python 源文件，本次记录定位到 comet.on_pretrain_routine_end。可以用两份原始 wheel 核对定义的位置与参数。"
---

## What changed in the distributions

The inspected source contains a definition for `ultralytics.utils.callbacks.comet.on_pretrain_routine_end` in 8.4.233. The corresponding path in the other wheel has no matching definition.

Named parameters: `trainer`

Parameters with no declared default include `trainer`.

## How to check the evidence

The comparison uses `ultralytics-8.4.232-py3-none-any.whl` and `ultralytics-8.4.233-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.232-py3-none-any.whl" "ultralytics.utils.callbacks.comet.on_pretrain_routine_end"
python inspect_ai_wheel.py "ultralytics-8.4.233-py3-none-any.whl" "ultralytics.utils.callbacks.comet.on_pretrain_routine_end"
```

[PyPI · 8.4.232 · 2026-12-10](https://pypi.org/project/ultralytics/8.4.232/#files) · [PyPI · 8.4.233 · 2026-12-10](https://pypi.org/project/ultralytics/8.4.233/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would look up references to `on_pretrain_routine_end` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

How would you verify ordering when both versions receive the same records?

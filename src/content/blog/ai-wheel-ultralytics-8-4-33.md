---
title: "ultralytics 8.4.33 · tuner.run_ray_tune adds the named parameter iterations"
description: "Comparing the 8.4.32 and 8.4.33 Python distributions reveals a change to tuner.run_ray_tune. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/ultralytics/8.4.33/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 ultralytics 的 8.4.32 和 8.4.33 两份 Python 发行文件，tuner.run_ray_tune 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `ultralytics.utils.tuner.run_ray_tune` shows the following differences.

- New named parameters · `iterations`, `search_alg`
- Names found only in the earlier definition · `max_samples`

## How to check the evidence

The comparison uses `ultralytics-8.4.32-py3-none-any.whl` and `ultralytics-8.4.33-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.32-py3-none-any.whl" "ultralytics.utils.tuner.run_ray_tune"
python inspect_ai_wheel.py "ultralytics-8.4.33-py3-none-any.whl" "ultralytics.utils.tuner.run_ray_tune"
```

[PyPI · 8.4.32 · 2026-03-30](https://pypi.org/project/ultralytics/8.4.32/#files) · [PyPI · 8.4.33 · 2026-03-31](https://pypi.org/project/ultralytics/8.4.33/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `iterations` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

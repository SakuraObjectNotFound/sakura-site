---
title: "xgboost 3.4.0 · continuation.run_training_continuation_determinism adds the named parameter learning_to_rank"
description: "Comparing the 3.3.0 and 3.4.0 Python distributions reveals a change to continuation.run_training_continuation_determinism. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://pypi.org/project/xgboost/3.4.0/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 xgboost 的 3.3.0 和 3.4.0 两份 Python 发行文件，continuation.run_training_continuation_determinism 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `xgboost.testing.continuation.run_training_continuation_determinism` shows the following differences.

- New named parameters · `learning_to_rank`
- New names without a default · `learning_to_rank`

## How to check the evidence

The comparison uses `xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl` and `xgboost-3.4.0-py3-none-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.continuation.run_training_continuation_determinism"
python inspect_ai_wheel.py "xgboost-3.4.0-py3-none-win_arm64.whl" "xgboost.testing.continuation.run_training_continuation_determinism"
```

[PyPI · 3.3.0 · 2026-06-17](https://pypi.org/project/xgboost/3.3.0/#files) · [PyPI · 3.4.0 · 2026-08-04](https://pypi.org/project/xgboost/3.4.0/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `learning_to_rank` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

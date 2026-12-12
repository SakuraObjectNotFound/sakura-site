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
updatedDate: 2026-12-12
---

## Comparing 3.3.0 with 3.4.0

Compare the signature of `xgboost.testing.continuation.run_training_continuation_determinism` in 3.3.0 and 3.4.0. Start with the arguments your application passes by name.

- New named parameters · `learning_to_rank`
- New names without a default · `learning_to_rank`

## Inspect both wheels

The comparison uses `xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl` and `xgboost-3.4.0-py3-none-win_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "xgboost-3.3.0-py3-none-macosx_12_0_arm64.whl" "xgboost.testing.continuation.run_training_continuation_determinism"
python inspect_ai_wheel.py "xgboost-3.4.0-py3-none-win_arm64.whl" "xgboost.testing.continuation.run_training_continuation_determinism"
```

[PyPI · 3.3.0 · 2026-06-17](https://pypi.org/project/xgboost/3.3.0/#files) · [PyPI · 3.4.0 · 2026-08-04](https://pypi.org/project/xgboost/3.4.0/#files)

## A regression check for your project

Find a call to `run_training_continuation_determinism` in your tests that worked with 3.3.0. Bind its arguments against the 3.4.0 signature. Record where `learning_to_rank` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `learning_to_rank` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `learning_to_rank`? What should happen if it reaches `run_training_continuation_determinism` without that value?

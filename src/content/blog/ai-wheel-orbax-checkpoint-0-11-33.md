---
title: "orbax-checkpoint 0.11.33 · test_utils.create_single_replica_restore_args drops the named parameter replica_axis_index"
description: "Comparing the 0.11.32 and 0.11.33 Python distributions reveals a change to test_utils.create_single_replica_restore_args. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/orbax-checkpoint/0.11.33/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 orbax-checkpoint 的 0.11.32 和 0.11.33 两份 Python 发行文件，test_utils.create_single_replica_restore_args 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.11.32 with 0.11.33

Compare the signature of `orbax.checkpoint.test_utils.create_single_replica_restore_args` in 0.11.32 and 0.11.33. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `replica_axis_index`
- Names formerly required in the definition · `replica_axis_index`

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.11.32-py3-none-any.whl` and `orbax_checkpoint-0.11.33-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.11.32-py3-none-any.whl" "orbax.checkpoint.test_utils.create_single_replica_restore_args"
python inspect_ai_wheel.py "orbax_checkpoint-0.11.33-py3-none-any.whl" "orbax.checkpoint.test_utils.create_single_replica_restore_args"
```

[PyPI · 0.11.32 · 2026-01-20](https://pypi.org/project/orbax-checkpoint/0.11.32/#files) · [PyPI · 0.11.33 · 2026-02-18](https://pypi.org/project/orbax-checkpoint/0.11.33/#files)

## A regression check for your project

Search your call sites for `replica_axis_index`. Trace one value through the wrapper down to `create_single_replica_restore_args`. Test the call with the same input on 0.11.32 and 0.11.33, and check where each version consumes that value.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `replica_axis_index` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `replica_axis_index` go when you replay a call to `create_single_replica_restore_args` against 0.11.33? Check the wrapper as well as the function signature.

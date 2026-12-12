---
title: "orbax-checkpoint 0.11.34 · checkpoint_utils.construct_restore_args adds the named parameter strict"
description: "Comparing the 0.11.33 and 0.11.34 Python distributions reveals a change to checkpoint_utils.construct_restore_args. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-08", "source": "https://pypi.org/project/orbax-checkpoint/0.11.34/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 orbax-checkpoint 的 0.11.33 和 0.11.34 两份 Python 发行文件，checkpoint_utils.construct_restore_args 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `orbax.checkpoint.checkpoint_utils.construct_restore_args` shows the following differences.

- New named parameters · `strict`

## How to check the evidence

The comparison uses `orbax_checkpoint-0.11.33-py3-none-any.whl` and `orbax_checkpoint-0.11.34-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.11.33-py3-none-any.whl" "orbax.checkpoint.checkpoint_utils.construct_restore_args"
python inspect_ai_wheel.py "orbax_checkpoint-0.11.34-py3-none-any.whl" "orbax.checkpoint.checkpoint_utils.construct_restore_args"
```

[PyPI · 0.11.33 · 2026-02-18](https://pypi.org/project/orbax-checkpoint/0.11.33/#files) · [PyPI · 0.11.34 · 2026-04-08](https://pypi.org/project/orbax-checkpoint/0.11.34/#files)

## A regression exercise for the application

Write two distinct demo records in one session, open another session and inspect what each can read back.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `strict` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which value should survive reopening, and which belongs only to the current request?

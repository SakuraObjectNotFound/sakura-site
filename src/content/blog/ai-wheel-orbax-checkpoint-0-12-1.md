---
title: "orbax-checkpoint 0.12.1 · test_utils.get_composite_save_args appears in the wheel"
description: "A comparison of orbax-checkpoint 0.12.0 and 0.12.1 locates a change at test_utils.get_composite_save_args. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-06-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-24", "source": "https://pypi.org/project/orbax-checkpoint/0.12.1/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "逐项比对 orbax-checkpoint 0.12.0 与 0.12.1 的 Python 源文件，本次记录定位到 test_utils.get_composite_save_args。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 0.12.0 with 0.12.1

The inspected source contains a definition for `orbax.checkpoint.test_utils.get_composite_save_args` in 0.12.1. The corresponding path in the other wheel has no matching definition.

Named parameters: `pytree`

Parameters with no declared default include `pytree`.

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.12.0-py3-none-any.whl` and `orbax_checkpoint-0.12.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.12.0-py3-none-any.whl" "orbax.checkpoint.test_utils.get_composite_save_args"
python inspect_ai_wheel.py "orbax_checkpoint-0.12.1-py3-none-any.whl" "orbax.checkpoint.test_utils.get_composite_save_args"
```

[PyPI · 0.12.0 · 2026-06-02](https://pypi.org/project/orbax-checkpoint/0.12.0/#files) · [PyPI · 0.12.1 · 2026-06-24](https://pypi.org/project/orbax-checkpoint/0.12.1/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `get_composite_save_args`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would look up references to `get_composite_save_args` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 0.12.0 and 0.12.1, where should it check whether `get_composite_save_args` is available?

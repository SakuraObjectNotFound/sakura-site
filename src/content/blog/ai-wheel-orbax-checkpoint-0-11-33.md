---
title: "orbax-checkpoint 0.11.33 · test_utils.create_single_replica_restore_args drops the named parameter replica_axis_index"
description: "A familiar face left the list. Do old calls still ask for it? From orbax-checkpoint 0.11.32 to 0.11.33, test_utils.create_single_replica_restore_args drops replica_axis_index from its explicit parameter list."
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/orbax-checkpoint/0.11.33/#files", "publisher": "orbax-checkpoint · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "形参表里少了个熟人，旧调用还在点它的名吗？orbax-checkpoint 0.11.32 → 0.11.33，test_utils.create_single_replica_restore_args 不再显式列出 replica_axis_index。"
updatedDate: 2026-12-12
---

## Comparing 0.11.32 with 0.11.33

Compare the signature of `orbax.checkpoint.test_utils.create_single_replica_restore_args` in 0.11.32 and 0.11.33. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `replica_axis_index`
- Names formerly required in the definition · `replica_axis_index`

## Inspect both wheels

The comparison uses `orbax_checkpoint-0.11.32-py3-none-any.whl` and `orbax_checkpoint-0.11.33-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "orbax_checkpoint-0.11.32-py3-none-any.whl" "orbax.checkpoint.test_utils.create_single_replica_restore_args"
python inspect_ai_wheel.py "orbax_checkpoint-0.11.33-py3-none-any.whl" "orbax.checkpoint.test_utils.create_single_replica_restore_args"
```

[PyPI · 0.11.32 · 2026-01-20](https://pypi.org/project/orbax-checkpoint/0.11.32/#files) · [PyPI · 0.11.33 · 2026-02-18](https://pypi.org/project/orbax-checkpoint/0.11.33/#files)

## A regression check for your project

Search your call sites for `replica_axis_index`. Trace one value through the wrapper down to `create_single_replica_restore_args`. Test the call with the same input on 0.11.32 and 0.11.33, and check where each version consumes that value.

[This month in AI](/ai/month/2026-02/)

## Reflections

For `orbax-checkpoint 0.11.33`, I would search configuration dictionaries for `replica_axis_index`. The signature of `orbax.checkpoint.test_utils.create_single_replica_restore_args` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `replica_axis_index` go when you replay a call to `create_single_replica_restore_args` against 0.11.33? Check the wrapper as well as the function signature.

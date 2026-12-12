---
title: "flax 0.12.6 · spmd.shard_value adds the named parameter out_sharding"
description: "Comparing the 0.12.5 and 0.12.6 Python distributions reveals a change to spmd.shard_value. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-20", "source": "https://pypi.org/project/flax/0.12.6/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.5 和 0.12.6 两份 Python 发行文件，spmd.shard_value 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.5 with 0.12.6

Compare the signature of `flax.core.spmd.shard_value` in 0.12.5 and 0.12.6. Start with the arguments your application passes by name.

- New named parameters · `out_sharding`
- Names found only in the earlier definition · `sharding`
- New names without a default · `out_sharding`
- Names formerly required in the definition · `sharding`

## Inspect both wheels

The comparison uses `flax-0.12.5-py3-none-any.whl` and `flax-0.12.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.5-py3-none-any.whl" "flax.core.spmd.shard_value"
python inspect_ai_wheel.py "flax-0.12.6-py3-none-any.whl" "flax.core.spmd.shard_value"
```

[PyPI · 0.12.5 · 2026-03-04](https://pypi.org/project/flax/0.12.5/#files) · [PyPI · 0.12.6 · 2026-03-20](https://pypi.org/project/flax/0.12.6/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

`flax.core.spmd.shard_value` requires `out_sharding` in 0.12.6. The name `sharding` from 0.12.5 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `flax.core.spmd.shard_value`? What test would tell you whether it still controls `out_sharding` after the move from 0.12.5 to 0.12.6?

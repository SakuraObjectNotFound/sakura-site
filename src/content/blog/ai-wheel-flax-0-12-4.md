---
title: "flax 0.12.4 · spmd.get_pspec adds the named parameter sharding"
description: "Comparing the 0.12.3 and 0.12.4 Python distributions reveals a change to spmd.get_pspec. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/flax/0.12.4/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.3 和 0.12.4 两份 Python 发行文件，spmd.get_pspec 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.3 with 0.12.4

Compare the signature of `flax.core.spmd.get_pspec` in 0.12.3 and 0.12.4. Start with the arguments your application passes by name.

- New named parameters · `sharding`
- Names found only in the earlier definition · `sharding_names`
- New names without a default · `sharding`
- Names formerly required in the definition · `sharding_names`

## Inspect both wheels

The comparison uses `flax-0.12.3-py3-none-any.whl` and `flax-0.12.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.3-py3-none-any.whl" "flax.core.spmd.get_pspec"
python inspect_ai_wheel.py "flax-0.12.4-py3-none-any.whl" "flax.core.spmd.get_pspec"
```

[PyPI · 0.12.3 · 2026-01-27](https://pypi.org/project/flax/0.12.3/#files) · [PyPI · 0.12.4 · 2026-02-12](https://pypi.org/project/flax/0.12.4/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `sharding` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `sharding`? What should happen if it reaches `get_pspec` without that value?

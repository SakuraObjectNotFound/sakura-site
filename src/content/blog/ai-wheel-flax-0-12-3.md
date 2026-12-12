---
title: "flax 0.12.3 · graph.vars_as adds the named parameter hijax"
description: "Comparing the 0.12.2 and 0.12.3 Python distributions reveals a change to graph.vars_as. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-27", "source": "https://pypi.org/project/flax/0.12.3/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.2 和 0.12.3 两份 Python 发行文件，graph.vars_as 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.2 with 0.12.3

Compare the signature of `flax.nnx.graph.vars_as` in 0.12.2 and 0.12.3. Start with the arguments your application passes by name.

- New named parameters · `hijax`, `ref`, `mutable`
- Names found only in the earlier definition · `is_hijax`, `has_ref`, `is_mutable`

## Inspect both wheels

The comparison uses `flax-0.12.2-py3-none-any.whl` and `flax-0.12.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.2-py3-none-any.whl" "flax.nnx.graph.vars_as"
python inspect_ai_wheel.py "flax-0.12.3-py3-none-any.whl" "flax.nnx.graph.vars_as"
```

[PyPI · 0.12.2 · 2025-12-18](https://pypi.org/project/flax/0.12.2/#files) · [PyPI · 0.12.3 · 2026-01-27](https://pypi.org/project/flax/0.12.3/#files)

## A regression check for your project

Search your call sites for `is_hijax`. Trace one value through the wrapper down to `vars_as`. Test the call with the same input on 0.12.2 and 0.12.3, and check where each version consumes that value.

[This month in AI](/ai/month/2026-01/)

## Reflections

For `flax 0.12.3`, I would search configuration dictionaries for `is_hijax`. The signature of `flax.nnx.graph.vars_as` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `flax.nnx.graph.vars_as`? What test would tell you whether it still controls `is_hijax` after the move from 0.12.2 to 0.12.3?

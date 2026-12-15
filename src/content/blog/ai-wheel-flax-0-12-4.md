---
title: "flax 0.12.4 · spmd.get_pspec adds the named parameter sharding"
description: "flax 0.12.4 adds sharding to the named parameters of spmd.get_pspec compared with 0.12.3. A new name in the signature. Check the small print before filling it in."
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/flax/0.12.4/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "flax 0.12.3 → 0.12.4，spmd.get_pspec 新增显式参数 sharding。签名多了位来客，先别急着给它填值。"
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

```shell
python inspect_ai_wheel.py "flax-0.12.3-py3-none-any.whl" "flax.core.spmd.get_pspec"
python inspect_ai_wheel.py "flax-0.12.4-py3-none-any.whl" "flax.core.spmd.get_pspec"
```

[PyPI · 0.12.3 · 2026-01-27](https://pypi.org/project/flax/0.12.3/#files) · [PyPI · 0.12.4 · 2026-02-12](https://pypi.org/project/flax/0.12.4/#files)

[This month in AI](/ai/month/2026-02/)

## Reflections

`flax.core.spmd.get_pspec` requires `sharding` in 0.12.4. The name `sharding_names` from 0.12.3 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `flax.core.spmd.get_pspec`? What test would tell you whether it still controls `sharding` after the move from 0.12.3 to 0.12.4?

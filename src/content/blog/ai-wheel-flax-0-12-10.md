---
title: "flax 0.12.10 · GetVariable.transpose adds the named parameter accum"
description: "GetVariable.transpose names accum explicitly in flax 0.12.10. The 0.12.9 signature leaves it off the list. Wrote your own list of allowed arguments? Time to dust it off."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/flax/0.12.10/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "GetVariable.transpose 在 flax 0.12.10 明列了 accum，0.12.9 的签名没列这一项。如果你手写过参数白名单，现在适合翻出来看看。"
updatedDate: 2026-12-12
---

## Comparing 0.12.9 with 0.12.10

Compare the signature of `flax.nnx.variablelib.GetVariable.transpose` in 0.12.9 and 0.12.10. Start with the arguments your application passes by name.

- New named parameters · `accum`
- Names found only in the earlier definition · `_`, `hijax_var`, `treedef`, `avals`, `var_type`
- New names without a default · `accum`
- Names formerly required in the definition · `_`, `hijax_var`, `treedef`, `avals`, `var_type`

## Inspect both wheels

The comparison uses `flax-0.12.9-py3-none-any.whl` and `flax-0.12.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "flax-0.12.9-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
```

[PyPI · 0.12.9 · 2026-08-18](https://pypi.org/project/flax/0.12.9/#files) · [PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

`flax.nnx.variablelib.GetVariable.transpose` requires `accum` in 0.12.10. The name `_` from 0.12.9 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `flax.nnx.variablelib.GetVariable.transpose`? What test would tell you whether it still controls `accum` after the move from 0.12.9 to 0.12.10?

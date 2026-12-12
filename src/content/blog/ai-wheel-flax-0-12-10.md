---
title: "flax 0.12.10 · GetVariable.transpose adds the named parameter accum"
description: "Comparing the 0.12.9 and 0.12.10 Python distributions reveals a change to GetVariable.transpose. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-24", "source": "https://pypi.org/project/flax/0.12.10/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.9 和 0.12.10 两份 Python 发行文件，GetVariable.transpose 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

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
---

## What changed in the distributions

The definition of `flax.nnx.variablelib.GetVariable.transpose` shows the following differences.

- New named parameters · `accum`
- Names found only in the earlier definition · `_`, `hijax_var`, `treedef`, `avals`, `var_type`
- New names without a default · `accum`
- Names formerly required in the definition · `_`, `hijax_var`, `treedef`, `avals`, `var_type`

## How to check the evidence

The comparison uses `flax-0.12.9-py3-none-any.whl` and `flax-0.12.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.9-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
python inspect_ai_wheel.py "flax-0.12.10-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.transpose"
```

[PyPI · 0.12.9 · 2026-08-18](https://pypi.org/project/flax/0.12.9/#files) · [PyPI · 0.12.10 · 2026-09-24](https://pypi.org/project/flax/0.12.10/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `accum` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to GetVariable.transpose before release?

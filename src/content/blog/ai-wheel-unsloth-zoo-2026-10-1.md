---
title: "unsloth-zoo 2026.10.1 · decision.load_decision_model adds the named parameter family"
description: "Comparing the 2026.9.9 and 2026.10.1 Python distributions reveals a change to decision.load_decision_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-06", "source": "https://pypi.org/project/unsloth-zoo/2026.10.1/#files", "publisher": "unsloth-zoo · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 unsloth-zoo 的 2026.9.9 和 2026.10.1 两份 Python 发行文件，decision.load_decision_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2026.9.9 with 2026.10.1

Compare the signature of `unsloth_zoo.mlx.decision.load_decision_model` in 2026.9.9 and 2026.10.1. Start with the arguments your application passes by name.

- New named parameters · `family`, `subfolder`, `base_model`, `token`

## Inspect both wheels

The comparison uses `unsloth_zoo-2026.9.9-py3-none-any.whl` and `unsloth_zoo-2026.10.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unsloth_zoo-2026.9.9-py3-none-any.whl" "unsloth_zoo.mlx.decision.load_decision_model"
python inspect_ai_wheel.py "unsloth_zoo-2026.10.1-py3-none-any.whl" "unsloth_zoo.mlx.decision.load_decision_model"
```

[PyPI · 2026.9.9 · 2026-10-01](https://pypi.org/project/unsloth-zoo/2026.9.9/#files) · [PyPI · 2026.10.1 · 2026-10-06](https://pypi.org/project/unsloth-zoo/2026.10.1/#files)

## A regression check for your project

Take a working 2026.9.9 call to `load_decision_model` and repeat it on 2026.10.1 with the same arguments. Then pass `family` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2026.10.1.

[This month in AI](/ai/month/2026-10/)

## Reflections

`unsloth_zoo.mlx.decision.load_decision_model` gained `family` with a default in 2026.10.1. I would first replay the call used in 2026.9.9, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `unsloth_zoo.mlx.decision.load_decision_model`? What test would tell you whether it still controls `family` after the move from 2026.9.9 to 2026.10.1?

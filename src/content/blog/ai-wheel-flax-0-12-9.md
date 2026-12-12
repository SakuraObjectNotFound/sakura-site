---
title: "flax 0.12.9 · GetVariable.abstract_eval drops the named parameter has_qdd"
description: "Comparing the 0.12.8 and 0.12.9 Python distributions reveals a change to GetVariable.abstract_eval. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/flax/0.12.9/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.8 和 0.12.9 两份 Python 发行文件，GetVariable.abstract_eval 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `flax.nnx.variablelib.GetVariable.abstract_eval` shows the following differences.

- Names found only in the earlier definition · `has_qdd`
- Names formerly required in the definition · `has_qdd`

## How to check the evidence

The comparison uses `flax-0.12.8-py3-none-any.whl` and `flax-0.12.9-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.8-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.abstract_eval"
python inspect_ai_wheel.py "flax-0.12.9-py3-none-any.whl" "flax.nnx.variablelib.GetVariable.abstract_eval"
```

[PyPI · 0.12.8 · 2026-07-20](https://pypi.org/project/flax/0.12.8/#files) · [PyPI · 0.12.9 · 2026-08-18](https://pypi.org/project/flax/0.12.9/#files)

## A regression exercise for the application

Fix one expected result and one known miss. Keep each record ID, score and denominator before comparing the aggregate.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `has_qdd` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Could the two records have exchanged scores while leaving the total unchanged?

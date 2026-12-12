---
title: "flax 0.12.8 · graphlib.clone adds the named parameter arrays"
description: "Comparing the 0.12.7 and 0.12.8 Python distributions reveals a change to graphlib.clone. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/flax/0.12.8/#files", "publisher": "flax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 flax 的 0.12.7 和 0.12.8 两份 Python 发行文件，graphlib.clone 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `flax.nnx.graphlib.clone` shows the following differences.

- New named parameters · `arrays`

## How to check the evidence

The comparison uses `flax-0.12.7-py3-none-any.whl` and `flax-0.12.8-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "flax-0.12.7-py3-none-any.whl" "flax.nnx.graphlib.clone"
python inspect_ai_wheel.py "flax-0.12.8-py3-none-any.whl" "flax.nnx.graphlib.clone"
```

[PyPI · 0.12.7 · 2026-04-22](https://pypi.org/project/flax/0.12.7/#files) · [PyPI · 0.12.8 · 2026-07-20](https://pypi.org/project/flax/0.12.8/#files)

## A regression exercise for the application

Use a local demo task and retain its input, one intermediate artifact and its completion state. Compare all three on replay.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `arrays` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the task stops halfway, which checkpoint identifies a safe place to resume?

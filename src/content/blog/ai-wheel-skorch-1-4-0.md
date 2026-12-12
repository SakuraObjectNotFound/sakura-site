---
title: "skorch 1.4.0 · NeuralNet.fit_loop adds the named parameter _routing_method"
description: "Comparing the 1.3.1 and 1.4.0 Python distributions reveals a change to NeuralNet.fit_loop. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-14", "source": "https://pypi.org/project/skorch/1.4.0/#files", "publisher": "skorch · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 skorch 的 1.3.1 和 1.4.0 两份 Python 发行文件，NeuralNet.fit_loop 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `skorch.net.NeuralNet.fit_loop` shows the following differences.

- New named parameters · `_routing_method`

## How to check the evidence

The comparison uses `skorch-1.3.1-py3-none-any.whl` and `skorch-1.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "skorch-1.3.1-py3-none-any.whl" "skorch.net.NeuralNet.fit_loop"
python inspect_ai_wheel.py "skorch-1.4.0-py3-none-any.whl" "skorch.net.NeuralNet.fit_loop"
```

[PyPI · 1.3.1 · 2025-12-22](https://pypi.org/project/skorch/1.3.1/#files) · [PyPI · 1.4.0 · 2026-05-14](https://pypi.org/project/skorch/1.4.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `_routing_method` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?

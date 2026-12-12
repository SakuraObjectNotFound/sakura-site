---
title: "txtai 9.5.0 · HFTrainer.prepare adds the named parameter merge"
description: "Comparing the 9.4.1 and 9.5.0 Python distributions reveals a change to HFTrainer.prepare. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-12", "source": "https://pypi.org/project/txtai/9.5.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 txtai 的 9.4.1 和 9.5.0 两份 Python 发行文件，HFTrainer.prepare 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `txtai.pipeline.train.hftrainer.HFTrainer.prepare` shows the following differences.

- New named parameters · `merge`
- New names without a default · `merge`

## How to check the evidence

The comparison uses `txtai-9.4.1-py3-none-any.whl` and `txtai-9.5.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.4.1-py3-none-any.whl" "txtai.pipeline.train.hftrainer.HFTrainer.prepare"
python inspect_ai_wheel.py "txtai-9.5.0-py3-none-any.whl" "txtai.pipeline.train.hftrainer.HFTrainer.prepare"
```

[PyPI · 9.4.1 · 2026-01-23](https://pypi.org/project/txtai/9.4.1/#files) · [PyPI · 9.5.0 · 2026-02-12](https://pypi.org/project/txtai/9.5.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `merge` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?

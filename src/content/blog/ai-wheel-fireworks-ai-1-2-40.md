---
title: "fireworks-ai 1.2.40 · FiretitanTrainingClient.optim_step adds the named parameter optim_params"
description: "Comparing the 1.2.39 and 1.2.40 Python distributions reveals a change to FiretitanTrainingClient.optim_step. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://pypi.org/project/fireworks-ai/1.2.40/#files", "publisher": "fireworks-ai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 fireworks-ai 的 1.2.39 和 1.2.40 两份 Python 发行文件，FiretitanTrainingClient.optim_step 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `fireworks.training.sdk.client.FiretitanTrainingClient.optim_step` shows the following differences.

- New named parameters · `optim_params`
- Names formerly required in the definition · `adam_params`

## How to check the evidence

The comparison uses `fireworks_ai-1.2.39-py3-none-any.whl` and `fireworks_ai-1.2.40-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "fireworks_ai-1.2.39-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanTrainingClient.optim_step"
python inspect_ai_wheel.py "fireworks_ai-1.2.40-py3-none-any.whl" "fireworks.training.sdk.client.FiretitanTrainingClient.optim_step"
```

[PyPI · 1.2.39 · 2026-11-26](https://pypi.org/project/fireworks-ai/1.2.39/#files) · [PyPI · 1.2.40 · 2026-11-30](https://pypi.org/project/fireworks-ai/1.2.40/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `optim_params` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?

---
title: "optimum-habana 1.21.0 · misc.speed_metrics adds the named parameter end_time"
description: "Comparing the 1.20.0 and 1.21.0 Python distributions reveals a change to misc.speed_metrics. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/optimum-habana/1.21.0/#files", "publisher": "optimum-habana · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 optimum-habana 的 1.20.0 和 1.21.0 两份 Python 发行文件，misc.speed_metrics 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `optimum.habana.utils.misc.speed_metrics` shows the following differences.

- New named parameters · `end_time`
- New names without a default · `end_time`

## How to check the evidence

The comparison uses `optimum_habana-1.20.0-py3-none-any.whl` and `optimum_habana-1.21.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "optimum_habana-1.20.0-py3-none-any.whl" "optimum.habana.utils.misc.speed_metrics"
python inspect_ai_wheel.py "optimum_habana-1.21.0-py3-none-any.whl" "optimum.habana.utils.misc.speed_metrics"
```

[PyPI · 1.20.0 · 2026-01-14](https://pypi.org/project/optimum-habana/1.20.0/#files) · [PyPI · 1.21.0 · 2026-04-16](https://pypi.org/project/optimum-habana/1.21.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `end_time` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?

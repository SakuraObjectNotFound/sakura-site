---
title: "numpyro 0.20.1 · util.progress_bar_factory adds the named parameter progress_rate"
description: "Comparing the 0.20.0 and 0.20.1 Python distributions reveals a change to util.progress_bar_factory. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-25", "source": "https://pypi.org/project/numpyro/0.20.1/#files", "publisher": "numpyro · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 numpyro 的 0.20.0 和 0.20.1 两份 Python 发行文件，util.progress_bar_factory 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.20.0 with 0.20.1

Compare the signature of `numpyro.util.progress_bar_factory` in 0.20.0 and 0.20.1. Start with the arguments your application passes by name.

- New named parameters · `progress_rate`
- New names without a default · `progress_rate`

## Inspect both wheels

The comparison uses `numpyro-0.20.0-py3-none-any.whl` and `numpyro-0.20.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "numpyro-0.20.0-py3-none-any.whl" "numpyro.util.progress_bar_factory"
python inspect_ai_wheel.py "numpyro-0.20.1-py3-none-any.whl" "numpyro.util.progress_bar_factory"
```

[PyPI · 0.20.0 · 2026-01-30](https://pypi.org/project/numpyro/0.20.0/#files) · [PyPI · 0.20.1 · 2026-03-25](https://pypi.org/project/numpyro/0.20.1/#files)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `progress_rate` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `progress_rate`? What should happen if it reaches `progress_bar_factory` without that value?

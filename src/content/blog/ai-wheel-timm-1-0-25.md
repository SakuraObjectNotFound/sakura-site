---
title: "timm 1.0.25 · adamp.projection adds the named parameter caution"
description: "Comparing the 1.0.24 and 1.0.25 Python distributions reveals a change to adamp.projection. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-23", "source": "https://pypi.org/project/timm/1.0.25/#files", "publisher": "timm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 timm 的 1.0.24 和 1.0.25 两份 Python 发行文件，adamp.projection 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.24 with 1.0.25

Compare the signature of `timm.optim.adamp.projection` in 1.0.24 and 1.0.25. Start with the arguments your application passes by name.

- New named parameters · `caution`

## Inspect both wheels

The comparison uses `timm-1.0.24-py3-none-any.whl` and `timm-1.0.25-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "timm-1.0.24-py3-none-any.whl" "timm.optim.adamp.projection"
python inspect_ai_wheel.py "timm-1.0.25-py3-none-any.whl" "timm.optim.adamp.projection"
```

[PyPI · 1.0.24 · 2026-01-07](https://pypi.org/project/timm/1.0.24/#files) · [PyPI · 1.0.25 · 2026-02-23](https://pypi.org/project/timm/1.0.25/#files)

## A regression check for your project

Take a working 1.0.24 call to `projection` and repeat it on 1.0.25 with the same arguments. Then pass `caution` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.0.25.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `caution` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `projection` use when you omit `caution` in 1.0.25? Which observable result would you compare with 1.0.24?

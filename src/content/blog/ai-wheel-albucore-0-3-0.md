---
title: "albucore 0.3.0 · geometric.remap adds the named parameter layout"
description: "Comparing the 0.2.21 and 0.3.0 Python distributions reveals a change to geometric.remap. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-12", "source": "https://pypi.org/project/albucore/0.3.0/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 albucore 的 0.2.21 和 0.3.0 两份 Python 发行文件，geometric.remap 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.2.21 with 0.3.0

Compare the signature of `albucore.geometric.remap` in 0.2.21 and 0.3.0. Start with the arguments your application passes by name.

- New named parameters · `layout`

## Inspect both wheels

The comparison uses `albucore-0.2.21-py3-none-any.whl` and `albucore-0.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "albucore-0.2.21-py3-none-any.whl" "albucore.geometric.remap"
python inspect_ai_wheel.py "albucore-0.3.0-py3-none-any.whl" "albucore.geometric.remap"
```

[PyPI · 0.2.21 · 2026-10-05](https://pypi.org/project/albucore/0.2.21/#files) · [PyPI · 0.3.0 · 2026-10-12](https://pypi.org/project/albucore/0.3.0/#files)

## A regression check for your project

Take a working 0.2.21 call to `remap` and repeat it on 0.3.0 with the same arguments. Then pass `layout` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.3.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `layout` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `remap` use when you omit `layout` in 0.3.0? Which observable result would you compare with 0.2.21?

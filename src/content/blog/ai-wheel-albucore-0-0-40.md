---
title: "albucore 0.0.40 · geometric.remap adds the named parameter dst"
description: "Comparing the 0.0.39 and 0.0.40 Python distributions reveals a change to geometric.remap. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/albucore/0.0.40/#files", "publisher": "albucore · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 albucore 的 0.0.39 和 0.0.40 两份 Python 发行文件，geometric.remap 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.0.39 with 0.0.40

Compare the signature of `albucore.geometric.remap` in 0.0.39 and 0.0.40. Start with the arguments your application passes by name.

- New named parameters · `dst`

## Inspect both wheels

The comparison uses `albucore-0.0.39-py3-none-any.whl` and `albucore-0.0.40-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "albucore-0.0.39-py3-none-any.whl" "albucore.geometric.remap"
python inspect_ai_wheel.py "albucore-0.0.40-py3-none-any.whl" "albucore.geometric.remap"
```

[PyPI · 0.0.39 · 2026-02-22](https://pypi.org/project/albucore/0.0.39/#files) · [PyPI · 0.0.40 · 2026-02-26](https://pypi.org/project/albucore/0.0.40/#files)

## A regression check for your project

Take a working 0.0.39 call to `remap` and repeat it on 0.0.40 with the same arguments. Then pass `dst` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.0.40.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `dst` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `remap` use when you omit `dst` in 0.0.40? Which observable result would you compare with 0.0.39?

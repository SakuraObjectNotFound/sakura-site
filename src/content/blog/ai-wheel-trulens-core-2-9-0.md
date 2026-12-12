---
title: "trulens-core 2.9.0 · TruSession.get_leaderboard adds the named parameter format"
description: "Comparing the 2.8.1 and 2.9.0 Python distributions reveals a change to TruSession.get_leaderboard. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-23", "source": "https://pypi.org/project/trulens-core/2.9.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 trulens-core 的 2.8.1 和 2.9.0 两份 Python 发行文件，TruSession.get_leaderboard 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.8.1 with 2.9.0

Compare the signature of `trulens.core.session.TruSession.get_leaderboard` in 2.8.1 and 2.9.0. Start with the arguments your application passes by name.

- New named parameters · `format`

## Inspect both wheels

The comparison uses `trulens_core-2.8.1-py3-none-any.whl` and `trulens_core-2.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.8.1-py3-none-any.whl" "trulens.core.session.TruSession.get_leaderboard"
python inspect_ai_wheel.py "trulens_core-2.9.0-py3-none-any.whl" "trulens.core.session.TruSession.get_leaderboard"
```

[PyPI · 2.8.1 · 2026-05-14](https://pypi.org/project/trulens-core/2.8.1/#files) · [PyPI · 2.9.0 · 2026-07-23](https://pypi.org/project/trulens-core/2.9.0/#files)

## A regression check for your project

Take a working 2.8.1 call to `get_leaderboard` and repeat it on 2.9.0 with the same arguments. Then pass `format` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.9.0.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `format` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_leaderboard` use when you omit `format` in 2.9.0? Which observable result would you compare with 2.8.1?

---
title: "supervision 0.28.0 · internal.format_warning adds the named parameter message"
description: "Comparing the 0.27.0 and 0.28.0 Python distributions reveals a change to internal.format_warning. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-30", "source": "https://pypi.org/project/supervision/0.28.0/#files", "publisher": "supervision · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 supervision 的 0.27.0 和 0.28.0 两份 Python 发行文件，internal.format_warning 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.27.0 with 0.28.0

Compare the signature of `supervision.utils.internal.format_warning` in 0.27.0 and 0.28.0. Start with the arguments your application passes by name.

- New named parameters · `message`
- Names found only in the earlier definition · `msg`
- New names without a default · `message`
- Names formerly required in the definition · `msg`

## Inspect both wheels

The comparison uses `supervision-0.27.0-py3-none-any.whl` and `supervision-0.28.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "supervision-0.27.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
```

[PyPI · 0.27.0 · 2025-11-16](https://pypi.org/project/supervision/0.27.0/#files) · [PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files)

## A regression check for your project

Find a call to `format_warning` in your tests that worked with 0.27.0. Bind its arguments against the 0.28.0 signature. Record where `message` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `message` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `message`? What should happen if it reaches `format_warning` without that value?

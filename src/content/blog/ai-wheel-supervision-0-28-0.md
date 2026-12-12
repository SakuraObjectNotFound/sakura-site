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

```shell
python inspect_ai_wheel.py "supervision-0.27.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
python inspect_ai_wheel.py "supervision-0.28.0-py3-none-any.whl" "supervision.utils.internal.format_warning"
```

[PyPI · 0.27.0 · 2025-11-16](https://pypi.org/project/supervision/0.27.0/#files) · [PyPI · 0.28.0 · 2026-04-30](https://pypi.org/project/supervision/0.28.0/#files)

## A regression check for your project

Find a call to `format_warning` in your tests that worked with 0.27.0. Bind its arguments against the 0.28.0 signature. Record where `message` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-04/)

## Reflections

`supervision.utils.internal.format_warning` requires `message` in 0.28.0. The name `msg` from 0.27.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `supervision.utils.internal.format_warning`? What test would tell you whether it still controls `message` after the move from 0.27.0 to 0.28.0?

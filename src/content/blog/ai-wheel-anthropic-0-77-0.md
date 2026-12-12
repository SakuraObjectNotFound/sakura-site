---
title: "anthropic 0.77.0 · Messages.stream adds the named parameter output_config"
description: "Comparing the 0.76.0 and 0.77.0 Python distributions reveals a change to Messages.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-29", "source": "https://pypi.org/project/anthropic/0.77.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 anthropic 的 0.76.0 和 0.77.0 两份 Python 发行文件，Messages.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.76.0 with 0.77.0

Compare the signature of `anthropic.resources.messages.messages.Messages.stream` in 0.76.0 and 0.77.0. Start with the arguments your application passes by name.

- New named parameters · `output_config`, `output_format`

## Inspect both wheels

The comparison uses `anthropic-0.76.0-py3-none-any.whl` and `anthropic-0.77.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-0.76.0-py3-none-any.whl" "anthropic.resources.messages.messages.Messages.stream"
python inspect_ai_wheel.py "anthropic-0.77.0-py3-none-any.whl" "anthropic.resources.messages.messages.Messages.stream"
```

[PyPI · 0.76.0 · 2026-01-13](https://pypi.org/project/anthropic/0.76.0/#files) · [PyPI · 0.77.0 · 2026-01-29](https://pypi.org/project/anthropic/0.77.0/#files)

## A regression check for your project

Take a working 0.76.0 call to `stream` and repeat it on 0.77.0 with the same arguments. Then pass `output_config` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.77.0.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `output_config` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `stream` use when you omit `output_config` in 0.77.0? Which observable result would you compare with 0.76.0?

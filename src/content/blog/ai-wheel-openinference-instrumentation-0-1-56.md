---
title: "openinference-instrumentation 0.1.56 · TraceConfig.mask adds the named parameter externalize"
description: "Comparing the 0.1.55 and 0.1.56 Python distributions reveals a change to TraceConfig.mask. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/openinference-instrumentation/0.1.56/#files", "publisher": "openinference-instrumentation · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 openinference-instrumentation 的 0.1.55 和 0.1.56 两份 Python 发行文件，TraceConfig.mask 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `openinference.instrumentation.config.TraceConfig.mask` shows the following differences.

- New named parameters · `externalize`

## How to check the evidence

The comparison uses `openinference_instrumentation-0.1.55-py3-none-any.whl` and `openinference_instrumentation-0.1.56-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "openinference_instrumentation-0.1.55-py3-none-any.whl" "openinference.instrumentation.config.TraceConfig.mask"
python inspect_ai_wheel.py "openinference_instrumentation-0.1.56-py3-none-any.whl" "openinference.instrumentation.config.TraceConfig.mask"
```

[PyPI · 0.1.55 · 2026-07-30](https://pypi.org/project/openinference-instrumentation/0.1.55/#files) · [PyPI · 0.1.56 · 2026-07-31](https://pypi.org/project/openinference-instrumentation/0.1.56/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `externalize` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?

---
title: "trulens-core 2.16.0 · HookService.ingest adds the named parameter environ"
description: "Comparing the 2.15.0 and 2.16.0 Python distributions reveals a change to HookService.ingest. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-19", "source": "https://pypi.org/project/trulens-core/2.16.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 trulens-core 的 2.15.0 和 2.16.0 两份 Python 发行文件，HookService.ingest 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.15.0 with 2.16.0

Compare the signature of `trulens.core.otel.client_hooks.service.HookService.ingest` in 2.15.0 and 2.16.0. Start with the arguments your application passes by name.

- New named parameters · `environ`

## Inspect both wheels

The comparison uses `trulens_core-2.15.0-py3-none-any.whl` and `trulens_core-2.16.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.15.0-py3-none-any.whl" "trulens.core.otel.client_hooks.service.HookService.ingest"
python inspect_ai_wheel.py "trulens_core-2.16.0-py3-none-any.whl" "trulens.core.otel.client_hooks.service.HookService.ingest"
```

[PyPI · 2.15.0 · 2026-10-05](https://pypi.org/project/trulens-core/2.15.0/#files) · [PyPI · 2.16.0 · 2026-10-19](https://pypi.org/project/trulens-core/2.16.0/#files)

## A regression check for your project

Take a working 2.15.0 call to `ingest` and repeat it on 2.16.0 with the same arguments. Then pass `environ` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.16.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `environ` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `ingest` use when you omit `environ` in 2.16.0? Which observable result would you compare with 2.15.0?

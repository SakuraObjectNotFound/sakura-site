---
title: "trulens-core 2.17.0 · Endpoint.track_all_costs adds the named parameter with_anthropic"
description: "Comparing the 2.16.0 and 2.17.0 Python distributions reveals a change to Endpoint.track_all_costs. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/trulens-core/2.17.0/#files", "publisher": "trulens-core · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 trulens-core 的 2.16.0 和 2.17.0 两份 Python 发行文件，Endpoint.track_all_costs 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.16.0 with 2.17.0

Compare the signature of `trulens.core.feedback.endpoint.Endpoint.track_all_costs` in 2.16.0 and 2.17.0. Start with the arguments your application passes by name.

- New named parameters · `with_anthropic`, `with_google`

## Inspect both wheels

The comparison uses `trulens_core-2.16.0-py3-none-any.whl` and `trulens_core-2.17.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "trulens_core-2.16.0-py3-none-any.whl" "trulens.core.feedback.endpoint.Endpoint.track_all_costs"
python inspect_ai_wheel.py "trulens_core-2.17.0-py3-none-any.whl" "trulens.core.feedback.endpoint.Endpoint.track_all_costs"
```

[PyPI · 2.16.0 · 2026-10-19](https://pypi.org/project/trulens-core/2.16.0/#files) · [PyPI · 2.17.0 · 2026-12-04](https://pypi.org/project/trulens-core/2.17.0/#files)

## A regression check for your project

Take a working 2.16.0 call to `track_all_costs` and repeat it on 2.17.0 with the same arguments. Then pass `with_anthropic` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.17.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `with_anthropic` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `track_all_costs` use when you omit `with_anthropic` in 2.17.0? Which observable result would you compare with 2.16.0?

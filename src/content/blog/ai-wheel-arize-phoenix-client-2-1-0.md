---
title: "arize-phoenix-client 2.1.0 · Spans.get_spans adds the named parameter name"
description: "Comparing the 2.0.1 and 2.1.0 Python distributions reveals a change to Spans.get_spans. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/arize-phoenix-client/2.1.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 arize-phoenix-client 的 2.0.1 和 2.1.0 两份 Python 发行文件，Spans.get_spans 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.0.1 with 2.1.0

Compare the signature of `phoenix.client.resources.spans.Spans.get_spans` in 2.0.1 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `name`, `span_kind`, `status_code`

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.0.1-py3-none-any.whl` and `arize_phoenix_client-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.0.1-py3-none-any.whl" "phoenix.client.resources.spans.Spans.get_spans"
python inspect_ai_wheel.py "arize_phoenix_client-2.1.0-py3-none-any.whl" "phoenix.client.resources.spans.Spans.get_spans"
```

[PyPI · 2.0.1 · 2026-03-14](https://pypi.org/project/arize-phoenix-client/2.0.1/#files) · [PyPI · 2.1.0 · 2026-03-18](https://pypi.org/project/arize-phoenix-client/2.1.0/#files)

## A regression check for your project

Take a working 2.0.1 call to `get_spans` and repeat it on 2.1.0 with the same arguments. Then pass `name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_spans` use when you omit `name` in 2.1.0? Which observable result would you compare with 2.0.1?

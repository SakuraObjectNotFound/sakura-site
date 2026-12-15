---
title: "arize-phoenix-client 2.1.0 · Spans.get_spans adds the named parameter name"
description: "Compare Spans.get_spans in arize-phoenix-client 2.0.1 and 2.1.0. The newer signature names name explicitly. A new name in the signature. Check the small print before filling it in."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://pypi.org/project/arize-phoenix-client/2.1.0/#files", "publisher": "arize-phoenix-client · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "从 arize-phoenix-client 2.0.1 升到 2.1.0，name 出现在 Spans.get_spans 的显式形参里。签名多了位来客，先别急着给它填值。"
updatedDate: 2026-12-12
---

## Comparing 2.0.1 with 2.1.0

Compare the signature of `phoenix.client.resources.spans.Spans.get_spans` in 2.0.1 and 2.1.0. Start with the arguments your application passes by name.

- New named parameters · `name`, `span_kind`, `status_code`

## Inspect both wheels

The comparison uses `arize_phoenix_client-2.0.1-py3-none-any.whl` and `arize_phoenix_client-2.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "arize_phoenix_client-2.0.1-py3-none-any.whl" "phoenix.client.resources.spans.Spans.get_spans"
python inspect_ai_wheel.py "arize_phoenix_client-2.1.0-py3-none-any.whl" "phoenix.client.resources.spans.Spans.get_spans"
```

[PyPI · 2.0.1 · 2026-03-14](https://pypi.org/project/arize-phoenix-client/2.0.1/#files) · [PyPI · 2.1.0 · 2026-03-18](https://pypi.org/project/arize-phoenix-client/2.1.0/#files)

## A regression check for your project

Take a working 2.0.1 call to `get_spans` and repeat it on 2.1.0 with the same arguments. Then pass `name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`phoenix.client.resources.spans.Spans.get_spans` gained `name` with a default in 2.1.0. I would first replay the call used in 2.0.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `phoenix.client.resources.spans.Spans.get_spans`? What test would tell you whether it still controls `name` after the move from 2.0.1 to 2.1.0?

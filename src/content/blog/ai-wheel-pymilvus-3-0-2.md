---
title: "pymilvus 3.0.2 · Prepare.get_persistent_segment_info_request adds the named parameter states"
description: "Compare Prepare.get_persistent_segment_info_request in pymilvus 3.0.1 and 3.0.2. The newer signature names states explicitly. This name now answers roll call in the signature."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://pypi.org/project/pymilvus/3.0.2/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "从 pymilvus 3.0.1 升到 3.0.2，states 出现在 Prepare.get_persistent_segment_info_request 的显式形参里。这个名字终于能在签名里点到了。"
updatedDate: 2026-12-12
---

## Comparing 3.0.1 with 3.0.2

Compare the signature of `pymilvus.client.prepare.Prepare.get_persistent_segment_info_request` in 3.0.1 and 3.0.2. Start with the arguments your application passes by name.

- New named parameters · `states`

## Inspect both wheels

The comparison uses `pymilvus-3.0.1-py3-none-any.whl` and `pymilvus-3.0.2-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pymilvus-3.0.1-py3-none-any.whl" "pymilvus.client.prepare.Prepare.get_persistent_segment_info_request"
python inspect_ai_wheel.py "pymilvus-3.0.2-py3-none-any.whl" "pymilvus.client.prepare.Prepare.get_persistent_segment_info_request"
```

[PyPI · 3.0.1 · 2026-07-29](https://pypi.org/project/pymilvus/3.0.1/#files) · [PyPI · 3.0.2 · 2026-09-18](https://pypi.org/project/pymilvus/3.0.2/#files)

## A regression check for your project

Take a working 3.0.1 call to `get_persistent_segment_info_request` and repeat it on 3.0.2 with the same arguments. Then pass `states` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.0.2.

[This month in AI](/ai/month/2026-09/)

## Reflections

`pymilvus.client.prepare.Prepare.get_persistent_segment_info_request` gained `states` with a default in 3.0.2. I would first replay the call used in 3.0.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `get_persistent_segment_info_request` use when you omit `states` in 3.0.2? Which observable result would you compare with 3.0.1?

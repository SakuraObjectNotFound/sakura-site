---
title: "unstructured-client 0.44.1 · retries.retry_with_backoff adds the named parameter min_attempts"
description: "Compare retries.retry_with_backoff in unstructured-client 0.44.0 and 0.44.1. The newer signature names min_attempts explicitly. Before copying the new example, ask the old wheel if it knows the name."
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/unstructured-client/0.44.1/#files", "publisher": "unstructured-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "从 unstructured-client 0.44.0 升到 0.44.1，min_attempts 出现在 retries.retry_with_backoff 的显式形参里。复制新版示例之前，先问问旧包认不认这个名字。"
updatedDate: 2026-12-12
---

## Comparing 0.44.0 with 0.44.1

Compare the signature of `unstructured_client.utils.retries.retry_with_backoff` in 0.44.0 and 0.44.1. Start with the arguments your application passes by name.

- New named parameters · `min_attempts`, `absolute_max_elapsed_time_ms`

## Inspect both wheels

The comparison uses `unstructured_client-0.44.0-py3-none-any.whl` and `unstructured_client-0.44.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "unstructured_client-0.44.0-py3-none-any.whl" "unstructured_client.utils.retries.retry_with_backoff"
python inspect_ai_wheel.py "unstructured_client-0.44.1-py3-none-any.whl" "unstructured_client.utils.retries.retry_with_backoff"
```

[PyPI · 0.44.0 · 2026-05-07](https://pypi.org/project/unstructured-client/0.44.0/#files) · [PyPI · 0.44.1 · 2026-05-27](https://pypi.org/project/unstructured-client/0.44.1/#files)

## A regression check for your project

Take a working 0.44.0 call to `retry_with_backoff` and repeat it on 0.44.1 with the same arguments. Then pass `min_attempts` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.44.1.

[This month in AI](/ai/month/2026-05/)

## Reflections

`unstructured_client.utils.retries.retry_with_backoff` gained `min_attempts` with a default in 0.44.1. I would first replay the call used in 0.44.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `unstructured_client.utils.retries.retry_with_backoff`? What test would tell you whether it still controls `min_attempts` after the move from 0.44.0 to 0.44.1?

---
title: "langfuse 4.7.0 · AsyncHttpClient.stream adds the named parameter force_multipart"
description: "Overlay both signatures and this name pops out. AsyncHttpClient.stream names force_multipart explicitly in langfuse 4.7.0. The 3.15.0 signature leaves it off the list."
pubDate: 2026-05-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-27", "source": "https://pypi.org/project/langfuse/4.7.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "把两版签名叠在一起，这个名字就冒出来了。AsyncHttpClient.stream 在 langfuse 4.7.0 明列了 force_multipart，3.15.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 3.15.0 with 4.7.0

Compare the signature of `langfuse.api.core.http_client.AsyncHttpClient.stream` in 3.15.0 and 4.7.0. Start with the arguments your application passes by name.

- New named parameters · `force_multipart`

## Inspect both wheels

The comparison uses `langfuse-3.15.0-py3-none-any.whl` and `langfuse-4.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langfuse-3.15.0-py3-none-any.whl" "langfuse.api.core.http_client.AsyncHttpClient.stream"
python inspect_ai_wheel.py "langfuse-4.7.0-py3-none-any.whl" "langfuse.api.core.http_client.AsyncHttpClient.stream"
```

[PyPI · 3.15.0 · 2026-05-21](https://pypi.org/project/langfuse/3.15.0/#files) · [PyPI · 4.7.0 · 2026-05-27](https://pypi.org/project/langfuse/4.7.0/#files)

## A regression check for your project

Take a working 3.15.0 call to `stream` and repeat it on 4.7.0 with the same arguments. Then pass `force_multipart` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.7.0.

[This month in AI](/ai/month/2026-05/)

## Reflections

`langfuse.api.core.http_client.AsyncHttpClient.stream` gained `force_multipart` with a default in 4.7.0. I would first replay the call used in 3.15.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `force_multipart` in 4.7.0? Which observable result would you compare with 3.15.0?

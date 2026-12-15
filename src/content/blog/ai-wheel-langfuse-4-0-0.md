---
title: "langfuse 4.0.0 · HttpClient.stream adds the named parameter force_multipart"
description: "HttpClient.stream names force_multipart explicitly in langfuse 4.0.0. The 3.14.5 signature leaves it off the list. Pairing old code with new docs? Circle this name."
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-10", "source": "https://pypi.org/project/langfuse/4.0.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "HttpClient.stream 在 langfuse 4.0.0 明列了 force_multipart，3.14.5 的签名没列这一项。老版本和新文档同桌时，这个名字值得圈出来。"
updatedDate: 2026-12-12
---

## Comparing 3.14.5 with 4.0.0

Compare the signature of `langfuse.api.core.http_client.HttpClient.stream` in 3.14.5 and 4.0.0. Start with the arguments your application passes by name.

- New named parameters · `force_multipart`

## Inspect both wheels

The comparison uses `langfuse-3.14.5-py3-none-any.whl` and `langfuse-4.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "langfuse-3.14.5-py3-none-any.whl" "langfuse.api.core.http_client.HttpClient.stream"
python inspect_ai_wheel.py "langfuse-4.0.0-py3-none-any.whl" "langfuse.api.core.http_client.HttpClient.stream"
```

[PyPI · 3.14.5 · 2026-02-23](https://pypi.org/project/langfuse/3.14.5/#files) · [PyPI · 4.0.0 · 2026-03-10](https://pypi.org/project/langfuse/4.0.0/#files)

## A regression check for your project

Take a working 3.14.5 call to `stream` and repeat it on 4.0.0 with the same arguments. Then pass `force_multipart` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.0.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

`langfuse.api.core.http_client.HttpClient.stream` gained `force_multipart` with a default in 4.0.0. I would first replay the call used in 3.14.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `force_multipart` in 4.0.0? Which observable result would you compare with 3.14.5?

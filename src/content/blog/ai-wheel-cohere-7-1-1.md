---
title: "cohere 7.1.1 · HttpClient.stream adds the named parameter optional_body"
description: "Comparing the 7.1.0 and 7.1.1 Python distributions reveals a change to HttpClient.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/cohere/7.1.1/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cohere 的 7.1.0 和 7.1.1 两份 Python 发行文件，HttpClient.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 7.1.0 with 7.1.1

Compare the signature of `cohere.core.http_client.HttpClient.stream` in 7.1.0 and 7.1.1. Start with the arguments your application passes by name.

- New named parameters · `optional_body`

## Inspect both wheels

The comparison uses `cohere-7.1.0-py3-none-any.whl` and `cohere-7.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "cohere-7.1.0-py3-none-any.whl" "cohere.core.http_client.HttpClient.stream"
python inspect_ai_wheel.py "cohere-7.1.1-py3-none-any.whl" "cohere.core.http_client.HttpClient.stream"
```

[PyPI · 7.1.0 · 2026-08-26](https://pypi.org/project/cohere/7.1.0/#files) · [PyPI · 7.1.1 · 2026-08-31](https://pypi.org/project/cohere/7.1.1/#files)

## A regression check for your project

Take a working 7.1.0 call to `stream` and repeat it on 7.1.1 with the same arguments. Then pass `optional_body` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 7.1.1.

[This month in AI](/ai/month/2026-08/)

## Reflections

`cohere.core.http_client.HttpClient.stream` gained `optional_body` with a default in 7.1.1. I would first replay the call used in 7.1.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `stream` use when you omit `optional_body` in 7.1.1? Which observable result would you compare with 7.1.0?

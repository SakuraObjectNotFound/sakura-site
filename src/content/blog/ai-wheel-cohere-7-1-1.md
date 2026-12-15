---
title: "cohere 7.1.1 · HttpClient.stream adds the named parameter optional_body"
description: "Overlay both signatures and this name pops out. Compare HttpClient.stream in cohere 7.1.0 and 7.1.1. The newer signature names optional_body explicitly."
pubDate: 2026-09-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-31", "source": "https://pypi.org/project/cohere/7.1.1/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "把两版签名叠在一起，这个名字就冒出来了。从 cohere 7.1.0 升到 7.1.1，optional_body 出现在 HttpClient.stream 的显式形参里。"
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

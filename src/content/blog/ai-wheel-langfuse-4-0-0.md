---
title: "langfuse 4.0.0 · HttpClient.stream adds the named parameter force_multipart"
description: "Comparing the 3.14.5 and 4.0.0 Python distributions reveals a change to HttpClient.stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-10", "source": "https://pypi.org/project/langfuse/4.0.0/#files", "publisher": "langfuse · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 langfuse 的 3.14.5 和 4.0.0 两份 Python 发行文件，HttpClient.stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.14.5 with 4.0.0

Compare the signature of `langfuse.api.core.http_client.HttpClient.stream` in 3.14.5 and 4.0.0. Start with the arguments your application passes by name.

- New named parameters · `force_multipart`

## Inspect both wheels

The comparison uses `langfuse-3.14.5-py3-none-any.whl` and `langfuse-4.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "langfuse-3.14.5-py3-none-any.whl" "langfuse.api.core.http_client.HttpClient.stream"
python inspect_ai_wheel.py "langfuse-4.0.0-py3-none-any.whl" "langfuse.api.core.http_client.HttpClient.stream"
```

[PyPI · 3.14.5 · 2026-02-23](https://pypi.org/project/langfuse/3.14.5/#files) · [PyPI · 4.0.0 · 2026-03-10](https://pypi.org/project/langfuse/4.0.0/#files)

## A regression check for your project

Take a working 3.14.5 call to `stream` and repeat it on 4.0.0 with the same arguments. Then pass `force_multipart` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.0.0.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `force_multipart` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `stream` use when you omit `force_multipart` in 4.0.0? Which observable result would you compare with 3.14.5?

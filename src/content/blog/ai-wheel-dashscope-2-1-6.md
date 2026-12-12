---
title: "dashscope 2.1.6 · SyncTransport.open_stream adds the named parameter content"
description: "Comparing the 2.1.5 and 2.1.6 Python distributions reveals a change to SyncTransport.open_stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/dashscope/2.1.6/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 2.1.5 和 2.1.6 两份 Python 发行文件，SyncTransport.open_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.1.5 with 2.1.6

Compare the signature of `dashscope.transport.http.SyncTransport.open_stream` in 2.1.5 and 2.1.6. Start with the arguments your application passes by name.

- New named parameters · `content`, `data`, `files`, `max_error_body_bytes`, `follow_redirects`, `auth`

## Inspect both wheels

The comparison uses `dashscope-2.1.5-py3-none-any.whl` and `dashscope-2.1.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-2.1.5-py3-none-any.whl" "dashscope.transport.http.SyncTransport.open_stream"
python inspect_ai_wheel.py "dashscope-2.1.6-py3-none-any.whl" "dashscope.transport.http.SyncTransport.open_stream"
```

[PyPI · 2.1.5 · 2026-12-04](https://pypi.org/project/dashscope/2.1.5/#files) · [PyPI · 2.1.6 · 2026-12-11](https://pypi.org/project/dashscope/2.1.6/#files)

## A regression check for your project

Take a working 2.1.5 call to `open_stream` and repeat it on 2.1.6 with the same arguments. Then pass `content` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.6.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `content` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `open_stream` use when you omit `content` in 2.1.6? Which observable result would you compare with 2.1.5?

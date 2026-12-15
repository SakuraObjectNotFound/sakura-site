---
title: "dashscope 2.1.6 · SyncTransport.open_stream adds the named parameter content"
description: "Calling by name? Check your address book. dashscope 2.1.6 adds content to the named parameters of SyncTransport.open_stream compared with 2.1.5."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/dashscope/2.1.6/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "按名字传参的朋友，请核对一下通讯录。dashscope 2.1.5 → 2.1.6，SyncTransport.open_stream 新增显式参数 content。"
updatedDate: 2026-12-12
---

## Comparing 2.1.5 with 2.1.6

Compare the signature of `dashscope.transport.http.SyncTransport.open_stream` in 2.1.5 and 2.1.6. Start with the arguments your application passes by name.

- New named parameters · `content`, `data`, `files`, `max_error_body_bytes`, `follow_redirects`, `auth`

## Inspect both wheels

The comparison uses `dashscope-2.1.5-py3-none-any.whl` and `dashscope-2.1.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-2.1.5-py3-none-any.whl" "dashscope.transport.http.SyncTransport.open_stream"
python inspect_ai_wheel.py "dashscope-2.1.6-py3-none-any.whl" "dashscope.transport.http.SyncTransport.open_stream"
```

[PyPI · 2.1.5 · 2026-12-04](https://pypi.org/project/dashscope/2.1.5/#files) · [PyPI · 2.1.6 · 2026-12-11](https://pypi.org/project/dashscope/2.1.6/#files)

## A regression check for your project

Take a working 2.1.5 call to `open_stream` and repeat it on 2.1.6 with the same arguments. Then pass `content` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.1.6.

[This month in AI](/ai/month/2026-12/)

## Reflections

`dashscope.transport.http.SyncTransport.open_stream` gained `content` with a default in 2.1.6. I would first replay the call used in 2.1.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `dashscope.transport.http.SyncTransport.open_stream`? What test would tell you whether it still controls `content` after the move from 2.1.5 to 2.1.6?

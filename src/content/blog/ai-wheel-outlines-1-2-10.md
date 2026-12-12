---
title: "outlines 1.2.10 · llamacpp.from_llamacpp adds the named parameter chat_mode"
description: "Comparing the 1.2.9 and 1.2.10 Python distributions reveals a change to llamacpp.from_llamacpp. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-06", "source": "https://pypi.org/project/outlines/1.2.10/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 outlines 的 1.2.9 和 1.2.10 两份 Python 发行文件，llamacpp.from_llamacpp 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.2.9 with 1.2.10

Compare the signature of `outlines.models.llamacpp.from_llamacpp` in 1.2.9 and 1.2.10. Start with the arguments your application passes by name.

- New named parameters · `chat_mode`

## Inspect both wheels

The comparison uses `outlines-1.2.9-py3-none-any.whl` and `outlines-1.2.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "outlines-1.2.9-py3-none-any.whl" "outlines.models.llamacpp.from_llamacpp"
python inspect_ai_wheel.py "outlines-1.2.10-py3-none-any.whl" "outlines.models.llamacpp.from_llamacpp"
```

[PyPI · 1.2.9 · 2025-11-24](https://pypi.org/project/outlines/1.2.9/#files) · [PyPI · 1.2.10 · 2026-02-06](https://pypi.org/project/outlines/1.2.10/#files)

## A regression check for your project

Take a working 1.2.9 call to `from_llamacpp` and repeat it on 1.2.10 with the same arguments. Then pass `chat_mode` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.2.10.

[This month in AI](/ai/month/2026-02/)

## Reflections

`outlines.models.llamacpp.from_llamacpp` gained `chat_mode` with a default in 1.2.10. I would first replay the call used in 1.2.9, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `from_llamacpp` use when you omit `chat_mode` in 1.2.10? Which observable result would you compare with 1.2.9?

---
title: "docling-core 2.66.0 · WebVTTFile.format adds the named parameter omit_voice_end"
description: "Comparing the 2.65.2 and 2.66.0 Python distributions reveals a change to WebVTTFile.format. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/docling-core/2.66.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling-core 的 2.65.2 和 2.66.0 两份 Python 发行文件，WebVTTFile.format 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.65.2 with 2.66.0

Compare the signature of `docling_core.types.doc.webvtt.WebVTTFile.format` in 2.65.2 and 2.66.0. Start with the arguments your application passes by name.

- New named parameters · `omit_voice_end`

## Inspect both wheels

The comparison uses `docling_core-2.65.2-py3-none-any.whl` and `docling_core-2.66.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.65.2-py3-none-any.whl" "docling_core.types.doc.webvtt.WebVTTFile.format"
python inspect_ai_wheel.py "docling_core-2.66.0-py3-none-any.whl" "docling_core.types.doc.webvtt.WebVTTFile.format"
```

[PyPI · 2.65.2 · 2026-02-23](https://pypi.org/project/docling-core/2.65.2/#files) · [PyPI · 2.66.0 · 2026-02-26](https://pypi.org/project/docling-core/2.66.0/#files)

## A regression check for your project

Take a working 2.65.2 call to `format` and repeat it on 2.66.0 with the same arguments. Then pass `omit_voice_end` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.66.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `omit_voice_end` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `format` use when you omit `omit_voice_end` in 2.66.0? Which observable result would you compare with 2.65.2?

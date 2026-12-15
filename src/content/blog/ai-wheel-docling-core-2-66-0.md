---
title: "docling-core 2.66.0 · WebVTTFile.format adds the named parameter omit_voice_end"
description: "A quick code review puzzle. Which entry just got a name tag? Compare WebVTTFile.format in docling-core 2.65.2 and 2.66.0. The newer signature names omit_voice_end explicitly."
pubDate: 2026-02-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-26", "source": "https://pypi.org/project/docling-core/2.66.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？从 docling-core 2.65.2 升到 2.66.0，omit_voice_end 出现在 WebVTTFile.format 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 2.65.2 with 2.66.0

Compare the signature of `docling_core.types.doc.webvtt.WebVTTFile.format` in 2.65.2 and 2.66.0. Start with the arguments your application passes by name.

- New named parameters · `omit_voice_end`

## Inspect both wheels

The comparison uses `docling_core-2.65.2-py3-none-any.whl` and `docling_core-2.66.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.65.2-py3-none-any.whl" "docling_core.types.doc.webvtt.WebVTTFile.format"
python inspect_ai_wheel.py "docling_core-2.66.0-py3-none-any.whl" "docling_core.types.doc.webvtt.WebVTTFile.format"
```

[PyPI · 2.65.2 · 2026-02-23](https://pypi.org/project/docling-core/2.65.2/#files) · [PyPI · 2.66.0 · 2026-02-26](https://pypi.org/project/docling-core/2.66.0/#files)

## A regression check for your project

Take a working 2.65.2 call to `format` and repeat it on 2.66.0 with the same arguments. Then pass `omit_voice_end` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.66.0.

[This month in AI](/ai/month/2026-02/)

## Reflections

`docling_core.types.doc.webvtt.WebVTTFile.format` gained `omit_voice_end` with a default in 2.66.0. I would first replay the call used in 2.65.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `format` use when you omit `omit_voice_end` in 2.66.0? Which observable result would you compare with 2.65.2?

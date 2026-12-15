---
title: "pyannote-audio 4.0.7 · Pipeline.from_pretrained adds the named parameter subfolder"
description: "Before copying the new example, ask the old wheel if it knows the name. pyannote-audio 4.0.7 adds subfolder to the named parameters of Pipeline.from_pretrained compared with 4.0.5."
pubDate: 2026-07-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-30", "source": "https://pypi.org/project/pyannote-audio/4.0.7/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。pyannote-audio 4.0.5 → 4.0.7，Pipeline.from_pretrained 新增显式参数 subfolder。"
updatedDate: 2026-12-12
---

## Comparing 4.0.5 with 4.0.7

Compare the signature of `pyannote.audio.core.pipeline.Pipeline.from_pretrained` in 4.0.5 and 4.0.7. Start with the arguments your application passes by name.

- New named parameters · `subfolder`

## Inspect both wheels

The comparison uses `pyannote_audio-4.0.5-py3-none-any.whl` and `pyannote_audio-4.0.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "pyannote_audio-4.0.5-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
python inspect_ai_wheel.py "pyannote_audio-4.0.7-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
```

[PyPI · 4.0.5 · 2026-06-22](https://pypi.org/project/pyannote-audio/4.0.5/#files) · [PyPI · 4.0.7 · 2026-06-30](https://pypi.org/project/pyannote-audio/4.0.7/#files)

## A regression check for your project

Take a working 4.0.5 call to `from_pretrained` and repeat it on 4.0.7 with the same arguments. Then pass `subfolder` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.0.7.

[This month in AI](/ai/month/2026-06/)

## Reflections

`pyannote.audio.core.pipeline.Pipeline.from_pretrained` gained `subfolder` with a default in 4.0.7. I would first replay the call used in 4.0.5, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `from_pretrained` use when you omit `subfolder` in 4.0.7? Which observable result would you compare with 4.0.5?

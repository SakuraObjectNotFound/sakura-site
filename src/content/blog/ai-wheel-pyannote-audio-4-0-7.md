---
title: "pyannote-audio 4.0.7 · Pipeline.from_pretrained adds the named parameter subfolder"
description: "Comparing the 4.0.5 and 4.0.7 Python distributions reveals a change to Pipeline.from_pretrained. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-30", "source": "https://pypi.org/project/pyannote-audio/4.0.7/#files", "publisher": "pyannote-audio · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 pyannote-audio 的 4.0.5 和 4.0.7 两份 Python 发行文件，Pipeline.from_pretrained 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.0.5 with 4.0.7

Compare the signature of `pyannote.audio.core.pipeline.Pipeline.from_pretrained` in 4.0.5 and 4.0.7. Start with the arguments your application passes by name.

- New named parameters · `subfolder`

## Inspect both wheels

The comparison uses `pyannote_audio-4.0.5-py3-none-any.whl` and `pyannote_audio-4.0.7-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "pyannote_audio-4.0.5-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
python inspect_ai_wheel.py "pyannote_audio-4.0.7-py3-none-any.whl" "pyannote.audio.core.pipeline.Pipeline.from_pretrained"
```

[PyPI · 4.0.5 · 2026-06-22](https://pypi.org/project/pyannote-audio/4.0.5/#files) · [PyPI · 4.0.7 · 2026-06-30](https://pypi.org/project/pyannote-audio/4.0.7/#files)

## A regression check for your project

Take a working 4.0.5 call to `from_pretrained` and repeat it on 4.0.7 with the same arguments. Then pass `subfolder` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.0.7.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would record whether the caller supplies `subfolder` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `from_pretrained` use when you omit `subfolder` in 4.0.7? Which observable result would you compare with 4.0.5?

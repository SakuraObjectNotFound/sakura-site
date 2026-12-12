---
title: "dashscope 1.27.1 · TranslationRecognizerChat.start adds the named parameter disfluency_removal_enabled"
description: "Comparing the 1.27.0 and 1.27.1 Python distributions reveals a change to TranslationRecognizerChat.start. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/dashscope/1.27.1/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 1.27.0 和 1.27.1 两份 Python 发行文件，TranslationRecognizerChat.start 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.27.0 with 1.27.1

Compare the signature of `dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start` in 1.27.0 and 1.27.1. Start with the arguments your application passes by name.

- New named parameters · `disfluency_removal_enabled`, `diarization_enabled`, `speaker_count`, `timestamp_alignment_enabled`, `special_word_filter`, `audio_event_detection_enabled`

## Inspect both wheels

The comparison uses `dashscope-1.27.0-py3-none-any.whl` and `dashscope-1.27.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-1.27.0-py3-none-any.whl" "dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start"
python inspect_ai_wheel.py "dashscope-1.27.1-py3-none-any.whl" "dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start"
```

[PyPI · 1.27.0 · 2026-08-18](https://pypi.org/project/dashscope/1.27.0/#files) · [PyPI · 1.27.1 · 2026-08-21](https://pypi.org/project/dashscope/1.27.1/#files)

## A regression check for your project

Take a working 1.27.0 call to `start` and repeat it on 1.27.1 with the same arguments. Then pass `disfluency_removal_enabled` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.27.1.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `disfluency_removal_enabled` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `start` use when you omit `disfluency_removal_enabled` in 1.27.1? Which observable result would you compare with 1.27.0?

---
title: "dashscope 1.27.1 · TranslationRecognizerChat.start adds the named parameter disfluency_removal_enabled"
description: "Compare TranslationRecognizerChat.start in dashscope 1.27.0 and 1.27.1. The newer signature names disfluency_removal_enabled explicitly. Wrote your own list of allowed arguments? Time to dust it off."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://pypi.org/project/dashscope/1.27.1/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "从 dashscope 1.27.0 升到 1.27.1，disfluency_removal_enabled 出现在 TranslationRecognizerChat.start 的显式形参里。如果你手写过参数白名单，现在适合翻出来看看。"
updatedDate: 2026-12-12
---

## Comparing 1.27.0 with 1.27.1

Compare the signature of `dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start` in 1.27.0 and 1.27.1. Start with the arguments your application passes by name.

- New named parameters · `disfluency_removal_enabled`, `diarization_enabled`, `speaker_count`, `timestamp_alignment_enabled`, `special_word_filter`, `audio_event_detection_enabled`

## Inspect both wheels

The comparison uses `dashscope-1.27.0-py3-none-any.whl` and `dashscope-1.27.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.27.0-py3-none-any.whl" "dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start"
python inspect_ai_wheel.py "dashscope-1.27.1-py3-none-any.whl" "dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start"
```

[PyPI · 1.27.0 · 2026-08-18](https://pypi.org/project/dashscope/1.27.0/#files) · [PyPI · 1.27.1 · 2026-08-21](https://pypi.org/project/dashscope/1.27.1/#files)

## A regression check for your project

Take a working 1.27.0 call to `start` and repeat it on 1.27.1 with the same arguments. Then pass `disfluency_removal_enabled` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.27.1.

[This month in AI](/ai/month/2026-08/)

## Reflections

`dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start` gained `disfluency_removal_enabled` with a default in 1.27.1. I would first replay the call used in 1.27.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `dashscope.audio.asr.translation_recognizer.TranslationRecognizerChat.start`? What test would tell you whether it still controls `disfluency_removal_enabled` after the move from 1.27.0 to 1.27.1?

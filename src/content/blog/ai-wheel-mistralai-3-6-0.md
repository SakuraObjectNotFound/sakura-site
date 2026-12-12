---
title: "mistralai 3.6.0 · RealtimeTranscription.transcribe_stream adds the named parameter diarize"
description: "Comparing the 3.5.0 and 3.6.0 Python distributions reveals a change to RealtimeTranscription.transcribe_stream. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/mistralai/3.6.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 mistralai 的 3.5.0 和 3.6.0 两份 Python 发行文件，RealtimeTranscription.transcribe_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.5.0 with 3.6.0

Compare the signature of `mistralai.extra.realtime.transcription.RealtimeTranscription.transcribe_stream` in 3.5.0 and 3.6.0. Start with the arguments your application passes by name.

- New named parameters · `diarize`, `context_bias`, `language`, `speaker_references`, `turn_detection`

## Inspect both wheels

The comparison uses `mistralai-3.5.0-py3-none-any.whl` and `mistralai-3.6.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "mistralai-3.5.0-py3-none-any.whl" "mistralai.extra.realtime.transcription.RealtimeTranscription.transcribe_stream"
python inspect_ai_wheel.py "mistralai-3.6.0-py3-none-any.whl" "mistralai.extra.realtime.transcription.RealtimeTranscription.transcribe_stream"
```

[PyPI · 3.5.0 · 2026-10-25](https://pypi.org/project/mistralai/3.5.0/#files) · [PyPI · 3.6.0 · 2026-10-28](https://pypi.org/project/mistralai/3.6.0/#files)

## A regression check for your project

Take a working 3.5.0 call to `transcribe_stream` and repeat it on 3.6.0 with the same arguments. Then pass `diarize` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.6.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`mistralai.extra.realtime.transcription.RealtimeTranscription.transcribe_stream` gained `diarize` with a default in 3.6.0. I would first replay the call used in 3.5.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `mistralai.extra.realtime.transcription.RealtimeTranscription.transcribe_stream`? What test would tell you whether it still controls `diarize` after the move from 3.5.0 to 3.6.0?

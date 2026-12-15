---
title: "mistralai 3.6.0 · RealtimeTranscription.transcribe_stream adds the named parameter diarize"
description: "Give that old call a checkup against the new parameter list. RealtimeTranscription.transcribe_stream names diarize explicitly in mistralai 3.6.0. The 3.5.0 signature leaves it off the list."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/mistralai/3.6.0/#files", "publisher": "mistralai · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "给旧调用做体检，先摸清新版的形参。RealtimeTranscription.transcribe_stream 在 mistralai 3.6.0 明列了 diarize，3.5.0 的签名没列这一项。"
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

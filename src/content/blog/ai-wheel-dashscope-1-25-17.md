---
title: "dashscope 1.25.17 · HttpSpeechSynthesizer.call appears in the wheel"
description: "A comparison of dashscope 1.25.16 and 1.25.17 locates a change at HttpSpeechSynthesizer.call. Both original wheels are available to inspect the definition and its arguments."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/dashscope/1.25.17/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "逐项比对 dashscope 1.25.16 与 1.25.17 的 Python 源文件，本次记录定位到 HttpSpeechSynthesizer.call。可以用两份原始 wheel 核对定义的位置与参数。"
updatedDate: 2026-12-12
---

## Comparing 1.25.16 with 1.25.17

The inspected source contains a definition for `dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call` in 1.25.17. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`, `text`, `voice`, `audio_format`, `sample_rate`, `stream`, `workspace`, `api_key`, `url`

Parameters with no declared default include `model`, `text`, `voice`.

## Inspect both wheels

The comparison uses `dashscope-1.25.16-py3-none-any.whl` and `dashscope-1.25.17-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-1.25.16-py3-none-any.whl" "dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call"
python inspect_ai_wheel.py "dashscope-1.25.17-py3-none-any.whl" "dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call"
```

[PyPI · 1.25.16 · 2026-04-07](https://pypi.org/project/dashscope/1.25.16/#files) · [PyPI · 1.25.17 · 2026-04-16](https://pypi.org/project/dashscope/1.25.17/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `call`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would look up references to `call` and trace the import used by the application. An older entry point can forward to a new location, so the file comparison alone cannot settle a migration.

## A question to consider

If a project supports both 1.25.16 and 1.25.17, where should it check whether `call` is available?

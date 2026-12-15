---
title: "dashscope 1.25.17 · HttpSpeechSynthesizer.call appears in the wheel"
description: "Two roll calls at the same path. Only the new release answers. dashscope 1.25.17 defines HttpSpeechSynthesizer.call. The same path in 1.25.16 has no matching definition."
pubDate: 2026-04-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-16", "source": "https://pypi.org/project/dashscope/1.25.17/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "同一路径两次点名，只有新版答了到。dashscope 1.25.16 → 1.25.17，新版源码里找到了 HttpSpeechSynthesizer.call，旧包同一路径没有对应定义。"
updatedDate: 2026-12-12
---

## Comparing 1.25.16 with 1.25.17

The inspected source contains a definition for `dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call` in 1.25.17. The corresponding path in the other wheel has no matching definition.

Named parameters: `model`, `text`, `voice`, `audio_format`, `sample_rate`, `stream`, `workspace`, `api_key`, `url`

Parameters with no declared default include `model`, `text`, `voice`.

## Inspect both wheels

The comparison uses `dashscope-1.25.16-py3-none-any.whl` and `dashscope-1.25.17-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.25.16-py3-none-any.whl" "dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call"
python inspect_ai_wheel.py "dashscope-1.25.17-py3-none-any.whl" "dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call"
```

[PyPI · 1.25.16 · 2026-04-07](https://pypi.org/project/dashscope/1.25.16/#files) · [PyPI · 1.25.17 · 2026-04-16](https://pypi.org/project/dashscope/1.25.17/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `call`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-04/)

## Reflections

The 1.25.17 source contains a synchronous definition for `dashscope.audio.http_tts.http_speech_synthesizer.HttpSpeechSynthesizer.call`. The scan found none at that path in 1.25.16. I would try the import used by the application to check whether the public entry point redirects the call.

## A question to consider

If a project supports both 1.25.16 and 1.25.17, where should it check whether `call` is available?

---
title: "dashscope 1.26.5 · OmniRealtimeConversation.update_session adds the named parameter input_audio_config"
description: "Comparing the 1.26.4 and 1.26.5 Python distributions reveals a change to OmniRealtimeConversation.update_session. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://pypi.org/project/dashscope/1.26.5/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 1.26.4 和 1.26.5 两份 Python 发行文件，OmniRealtimeConversation.update_session 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.26.4 with 1.26.5

Compare the signature of `dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session` in 1.26.4 and 1.26.5. Start with the arguments your application passes by name.

- New named parameters · `input_audio_config`, `output_audio_config`

## Inspect both wheels

The comparison uses `dashscope-1.26.4-py3-none-any.whl` and `dashscope-1.26.5-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dashscope-1.26.4-py3-none-any.whl" "dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session"
python inspect_ai_wheel.py "dashscope-1.26.5-py3-none-any.whl" "dashscope.audio.qwen_omni.omni_realtime.OmniRealtimeConversation.update_session"
```

[PyPI · 1.26.4 · 2026-07-17](https://pypi.org/project/dashscope/1.26.4/#files) · [PyPI · 1.26.5 · 2026-07-31](https://pypi.org/project/dashscope/1.26.5/#files)

## A regression check for your project

Take a working 1.26.4 call to `update_session` and repeat it on 1.26.5 with the same arguments. Then pass `input_audio_config` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.26.5.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `input_audio_config` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `update_session` use when you omit `input_audio_config` in 1.26.5? Which observable result would you compare with 1.26.4?

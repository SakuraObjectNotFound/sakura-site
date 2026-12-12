---
title: "dashscope 1.25.11 · QwenTtsRealtime.update_session adds the named parameter instructions"
description: "Comparing the 1.25.10 and 1.25.11 Python distributions reveals a change to QwenTtsRealtime.update_session. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-03", "source": "https://pypi.org/project/dashscope/1.25.11/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 dashscope 的 1.25.10 和 1.25.11 两份 Python 发行文件，QwenTtsRealtime.update_session 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.25.10 with 1.25.11

Compare the signature of `dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session` in 1.25.10 and 1.25.11. Start with the arguments your application passes by name.

- New named parameters · `instructions`, `optimize_instructions`

## Inspect both wheels

The comparison uses `dashscope-1.25.10-py3-none-any.whl` and `dashscope-1.25.11-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "dashscope-1.25.10-py3-none-any.whl" "dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session"
python inspect_ai_wheel.py "dashscope-1.25.11-py3-none-any.whl" "dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session"
```

[PyPI · 1.25.10 · 2026-01-29](https://pypi.org/project/dashscope/1.25.10/#files) · [PyPI · 1.25.11 · 2026-02-03](https://pypi.org/project/dashscope/1.25.11/#files)

## A regression check for your project

Take a working 1.25.10 call to `update_session` and repeat it on 1.25.11 with the same arguments. Then pass `instructions` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 1.25.11.

[This month in AI](/ai/month/2026-02/)

## Reflections

`dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session` gained `instructions` with a default in 1.25.11. I would first replay the call used in 1.25.10, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `dashscope.audio.qwen_tts_realtime.qwen_tts_realtime.QwenTtsRealtime.update_session`? What test would tell you whether it still controls `instructions` after the move from 1.25.10 to 1.25.11?

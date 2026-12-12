---
title: "librosa 1.0.1 · effects.pitch_shift adds the named parameter n_fft"
description: "Comparing the 1.0.0 and 1.0.1 Python distributions reveals a change to effects.pitch_shift. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-12", "source": "https://pypi.org/project/librosa/1.0.1/#files", "publisher": "librosa · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 librosa 的 1.0.0 和 1.0.1 两份 Python 发行文件，effects.pitch_shift 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.0.1

Compare the signature of `librosa.effects.pitch_shift` in 1.0.0 and 1.0.1. Start with the arguments your application passes by name.

- New named parameters · `n_fft`, `hop_length`, `win_length`, `window`, `center`, `pad_mode`

## Inspect both wheels

The comparison uses `librosa-1.0.0-py3-none-any.whl` and `librosa-1.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "librosa-1.0.0-py3-none-any.whl" "librosa.effects.pitch_shift"
python inspect_ai_wheel.py "librosa-1.0.1-py3-none-any.whl" "librosa.effects.pitch_shift"
```

[PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/librosa/1.0.0/#files) · [PyPI · 1.0.1 · 2026-11-12](https://pypi.org/project/librosa/1.0.1/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `n_fft` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `pitch_shift` use when you omit `n_fft` in 1.0.1? Which observable result would you compare with 1.0.0?

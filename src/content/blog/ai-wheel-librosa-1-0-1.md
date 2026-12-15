---
title: "librosa 1.0.1 · effects.pitch_shift adds the named parameter n_fft"
description: "The call site hasn’t moved. The signature pulled up another chair. effects.pitch_shift names n_fft explicitly in librosa 1.0.1. The 1.0.0 signature leaves it off the list."
pubDate: 2026-11-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-12", "source": "https://pypi.org/project/librosa/1.0.1/#files", "publisher": "librosa · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "调用处还没动，形参表已经加了把椅子。effects.pitch_shift 在 librosa 1.0.1 明列了 n_fft，1.0.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.0.0 with 1.0.1

Compare the signature of `librosa.effects.pitch_shift` in 1.0.0 and 1.0.1. Start with the arguments your application passes by name.

- New named parameters · `n_fft`, `hop_length`, `win_length`, `window`, `center`, `pad_mode`

## Inspect both wheels

The comparison uses `librosa-1.0.0-py3-none-any.whl` and `librosa-1.0.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "librosa-1.0.0-py3-none-any.whl" "librosa.effects.pitch_shift"
python inspect_ai_wheel.py "librosa-1.0.1-py3-none-any.whl" "librosa.effects.pitch_shift"
```

[PyPI · 1.0.0 · 2026-08-11](https://pypi.org/project/librosa/1.0.0/#files) · [PyPI · 1.0.1 · 2026-11-12](https://pypi.org/project/librosa/1.0.1/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

`librosa.effects.pitch_shift` gained `n_fft` with a default in 1.0.1. I would first replay the call used in 1.0.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `librosa.effects.pitch_shift`? What test would tell you whether it still controls `n_fft` after the move from 1.0.0 to 1.0.1?

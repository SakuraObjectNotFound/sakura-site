---
title: "speechbrain 1.1.0 · Pretrained.from_hparams drops the named parameter pymodule_file"
description: "Comparing the 1.0.3 and 1.1.0 Python distributions reveals a change to Pretrained.from_hparams. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/speechbrain/1.1.0/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 speechbrain 的 1.0.3 和 1.1.0 两份 Python 发行文件，Pretrained.from_hparams 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `speechbrain.inference.interfaces.Pretrained.from_hparams` shows the following differences.

- Names found only in the earlier definition · `pymodule_file`, `overrides`, `savedir`, `use_auth_token`, `revision`, `download_only`, `huggingface_cache_dir`, `overrides_must_match`, `local_strategy`

## How to check the evidence

The comparison uses `speechbrain-1.0.3-py3-none-any.whl` and `speechbrain-1.1.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "speechbrain-1.0.3-py3-none-any.whl" "speechbrain.inference.interfaces.Pretrained.from_hparams"
python inspect_ai_wheel.py "speechbrain-1.1.0-py3-none-any.whl" "speechbrain.inference.interfaces.Pretrained.from_hparams"
```

[PyPI · 1.0.3 · 2025-04-07](https://pypi.org/project/speechbrain/1.0.3/#files) · [PyPI · 1.1.0 · 2026-03-31](https://pypi.org/project/speechbrain/1.1.0/#files)

## A regression exercise for the application

Record a short sentence with leading silence. Keep the sample rate, silence duration and resulting time markers.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `pymodule_file` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which two outputs would separate a boundary change from a change in transcription?

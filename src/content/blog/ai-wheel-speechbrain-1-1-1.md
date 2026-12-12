---
title: "speechbrain 1.1.1 · dataio.load_data_csv adds the named parameter col_types"
description: "Comparing the 1.1.0 and 1.1.1 Python distributions reveals a change to dataio.load_data_csv. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/speechbrain/1.1.1/#files", "publisher": "speechbrain · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 speechbrain 的 1.1.0 和 1.1.1 两份 Python 发行文件，dataio.load_data_csv 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `speechbrain.dataio.dataio.load_data_csv` shows the following differences.

- New named parameters · `col_types`

## How to check the evidence

The comparison uses `speechbrain-1.1.0-py3-none-any.whl` and `speechbrain-1.1.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "speechbrain-1.1.0-py3-none-any.whl" "speechbrain.dataio.dataio.load_data_csv"
python inspect_ai_wheel.py "speechbrain-1.1.1-py3-none-any.whl" "speechbrain.dataio.dataio.load_data_csv"
```

[PyPI · 1.1.0 · 2026-03-31](https://pypi.org/project/speechbrain/1.1.0/#files) · [PyPI · 1.1.1 · 2026-08-27](https://pypi.org/project/speechbrain/1.1.1/#files)

## A regression exercise for the application

Record a short sentence with leading silence. Keep the sample rate, silence duration and resulting time markers.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `col_types` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which two outputs would separate a boundary change from a change in transcription?

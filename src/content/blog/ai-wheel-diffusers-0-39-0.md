---
title: "diffusers 0.39.0 · export_utils.encode_video drops the named parameter video"
description: "Comparing the 0.38.0 and 0.39.0 Python distributions reveals a change to export_utils.encode_video. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-03", "source": "https://pypi.org/project/diffusers/0.39.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 diffusers 的 0.38.0 和 0.39.0 两份 Python 发行文件，export_utils.encode_video 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `diffusers.pipelines.ltx2.export_utils.encode_video` shows the following differences.

- Names found only in the earlier definition · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`, `video_chunks_number`
- Names formerly required in the definition · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`

## How to check the evidence

The comparison uses `diffusers-0.38.0-py3-none-any.whl` and `diffusers-0.39.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
```

[PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files) · [PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files)

## A regression exercise for the application

Keep an empty input, an accented character and trailing whitespace as separate cases. Compare lengths and values after a round trip.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `video` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which fixture could look unchanged on screen while differing in a character-by-character comparison?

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
updatedDate: 2026-12-12
---

## Comparing 0.38.0 with 0.39.0

Compare the signature of `diffusers.pipelines.ltx2.export_utils.encode_video` in 0.38.0 and 0.39.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`, `video_chunks_number`
- Names formerly required in the definition · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`

## Inspect both wheels

The comparison uses `diffusers-0.38.0-py3-none-any.whl` and `diffusers-0.39.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
```

[PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files) · [PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files)

## A regression check for your project

Search your call sites for `video`. Trace one value through the wrapper down to `encode_video`. Test the call with the same input on 0.38.0 and 0.39.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `video` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `video` go when you replay a call to `encode_video` against 0.39.0? Check the wrapper as well as the function signature.

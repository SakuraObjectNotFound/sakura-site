---
title: "diffusers 0.39.0 · export_utils.encode_video drops the named parameter video"
description: "From diffusers 0.38.0 to 0.39.0, export_utils.encode_video drops video from its explicit parameter list. The signature dropped a name. Did the wrapper get the memo?"
pubDate: 2026-07-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-03", "source": "https://pypi.org/project/diffusers/0.39.0/#files", "publisher": "diffusers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "diffusers 0.38.0 → 0.39.0，export_utils.encode_video 不再显式列出 video。签名划掉一个名字，包装层收到消息了吗？"
updatedDate: 2026-12-12
---

## Comparing 0.38.0 with 0.39.0

Compare the signature of `diffusers.pipelines.ltx2.export_utils.encode_video` in 0.38.0 and 0.39.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`, `video_chunks_number`
- Names formerly required in the definition · `video`, `fps`, `audio`, `audio_sample_rate`, `output_path`

## Inspect both wheels

The comparison uses `diffusers-0.38.0-py3-none-any.whl` and `diffusers-0.39.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "diffusers-0.38.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
python inspect_ai_wheel.py "diffusers-0.39.0-py3-none-any.whl" "diffusers.pipelines.ltx2.export_utils.encode_video"
```

[PyPI · 0.38.0 · 2026-05-01](https://pypi.org/project/diffusers/0.38.0/#files) · [PyPI · 0.39.0 · 2026-07-03](https://pypi.org/project/diffusers/0.39.0/#files)

## A regression check for your project

Search your call sites for `video`. Trace one value through the wrapper down to `encode_video`. Test the call with the same input on 0.38.0 and 0.39.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-07/)

## Reflections

For `diffusers 0.39.0`, I would search configuration dictionaries for `video`. The signature of `diffusers.pipelines.ltx2.export_utils.encode_video` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `diffusers.pipelines.ltx2.export_utils.encode_video`? What test would tell you whether it still controls `video` after the move from 0.38.0 to 0.39.0?

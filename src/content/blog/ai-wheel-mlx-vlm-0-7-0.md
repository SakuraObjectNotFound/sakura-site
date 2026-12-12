---
title: "mlx-vlm 0.7.0 · utils.load_video adds the named parameter sampling"
description: "Comparing the 0.6.17 and 0.7.0 Python distributions reveals a change to utils.load_video. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-07", "source": "https://pypi.org/project/mlx-vlm/0.7.0/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.6.17 和 0.7.0 两份 Python 发行文件，utils.load_video 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.6.17 with 0.7.0

Compare the signature of `mlx_vlm.utils.load_video` in 0.6.17 and 0.7.0. Start with the arguments your application passes by name.

- New named parameters · `sampling`
- Names found only in the earlier definition · `fps`, `nframes`, `min_frames`, `max_frames`, `frame_factor`

## Inspect both wheels

The comparison uses `mlx_vlm-0.6.17-py3-none-any.whl` and `mlx_vlm-0.7.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.17-py3-none-any.whl" "mlx_vlm.utils.load_video"
python inspect_ai_wheel.py "mlx_vlm-0.7.0-py3-none-any.whl" "mlx_vlm.utils.load_video"
```

[PyPI · 0.6.17 · 2026-08-26](https://pypi.org/project/mlx-vlm/0.6.17/#files) · [PyPI · 0.7.0 · 2026-09-07](https://pypi.org/project/mlx-vlm/0.7.0/#files)

## A regression check for your project

Search your call sites for `fps`. Trace one value through the wrapper down to `load_video`. Test the call with the same input on 0.6.17 and 0.7.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `sampling` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `fps` go when you replay a call to `load_video` against 0.7.0? Check the wrapper as well as the function signature.

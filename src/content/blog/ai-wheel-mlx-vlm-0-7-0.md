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

```shell
python inspect_ai_wheel.py "mlx_vlm-0.6.17-py3-none-any.whl" "mlx_vlm.utils.load_video"
python inspect_ai_wheel.py "mlx_vlm-0.7.0-py3-none-any.whl" "mlx_vlm.utils.load_video"
```

[PyPI · 0.6.17 · 2026-08-26](https://pypi.org/project/mlx-vlm/0.6.17/#files) · [PyPI · 0.7.0 · 2026-09-07](https://pypi.org/project/mlx-vlm/0.7.0/#files)

## A regression check for your project

Search your call sites for `fps`. Trace one value through the wrapper down to `load_video`. Test the call with the same input on 0.6.17 and 0.7.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

For `mlx-vlm 0.7.0`, I would search configuration dictionaries for `fps`. The signature of `mlx_vlm.utils.load_video` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `mlx_vlm.utils.load_video`? What test would tell you whether it still controls `fps` after the move from 0.6.17 to 0.7.0?

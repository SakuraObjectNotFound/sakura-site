---
title: "mlx-vlm 0.3.10 · chat_ui.chat adds the named parameter top_p"
description: "Comparing the 0.3.9 and 0.3.10 Python distributions reveals a change to chat_ui.chat. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-28", "source": "https://pypi.org/project/mlx-vlm/0.3.10/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 mlx-vlm 的 0.3.9 和 0.3.10 两份 Python 发行文件，chat_ui.chat 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `mlx_vlm.chat_ui.chat` shows the following differences.

- New named parameters · `top_p`, `repetition_penalty`, `system_prompt`
- New names without a default · `top_p`, `repetition_penalty`, `system_prompt`

## How to check the evidence

The comparison uses `mlx_vlm-0.3.9-py3-none-any.whl` and `mlx_vlm-0.3.10-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "mlx_vlm-0.3.9-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
python inspect_ai_wheel.py "mlx_vlm-0.3.10-py3-none-any.whl" "mlx_vlm.chat_ui.chat"
```

[PyPI · 0.3.9 · 2025-12-03](https://pypi.org/project/mlx-vlm/0.3.9/#files) · [PyPI · 0.3.10 · 2026-01-28](https://pypi.org/project/mlx-vlm/0.3.10/#files)

## A regression exercise for the application

Keep a single-turn request and one with prior context. Compare the input fields, response structure and value read by the consumer.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `top_p` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which additional data path does a multi-turn request exercise after the single-turn case passes?

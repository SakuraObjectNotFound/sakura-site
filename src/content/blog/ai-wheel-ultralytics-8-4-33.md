---
title: "ultralytics 8.4.33 · tuner.run_ray_tune adds the named parameter iterations"
description: "Comparing the 8.4.32 and 8.4.33 Python distributions reveals a change to tuner.run_ray_tune. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-31", "source": "https://pypi.org/project/ultralytics/8.4.33/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 ultralytics 的 8.4.32 和 8.4.33 两份 Python 发行文件，tuner.run_ray_tune 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 8.4.32 with 8.4.33

Compare the signature of `ultralytics.utils.tuner.run_ray_tune` in 8.4.32 and 8.4.33. Start with the arguments your application passes by name.

- New named parameters · `iterations`, `search_alg`
- Names found only in the earlier definition · `max_samples`

## Inspect both wheels

The comparison uses `ultralytics-8.4.32-py3-none-any.whl` and `ultralytics-8.4.33-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.32-py3-none-any.whl" "ultralytics.utils.tuner.run_ray_tune"
python inspect_ai_wheel.py "ultralytics-8.4.33-py3-none-any.whl" "ultralytics.utils.tuner.run_ray_tune"
```

[PyPI · 8.4.32 · 2026-03-30](https://pypi.org/project/ultralytics/8.4.32/#files) · [PyPI · 8.4.33 · 2026-03-31](https://pypi.org/project/ultralytics/8.4.33/#files)

## A regression check for your project

Search your call sites for `max_samples`. Trace one value through the wrapper down to `run_ray_tune`. Test the call with the same input on 8.4.32 and 8.4.33, and check where each version consumes that value.

[This month in AI](/ai/month/2026-03/)

## Reflections

For `ultralytics 8.4.33`, I would search configuration dictionaries for `max_samples`. The signature of `ultralytics.utils.tuner.run_ray_tune` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `ultralytics.utils.tuner.run_ray_tune`? What test would tell you whether it still controls `max_samples` after the move from 8.4.32 to 8.4.33?

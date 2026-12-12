---
title: "kernels 0.12.0 · utils.load_kernel now requires lockfile"
description: "Comparing the 0.11.7 and 0.12.0 Python distributions reveals a change to utils.load_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-01-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-24", "source": "https://pypi.org/project/kernels/0.12.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.11.7 和 0.12.0 两份 Python 发行文件，utils.load_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `kernels.utils.load_kernel` shows the following differences.

- New names without a default · `lockfile`

## How to check the evidence

The comparison uses `kernels-0.11.7-py3-none-any.whl` and `kernels-0.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.11.7-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.12.0-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.11.7 · 2026-01-08](https://pypi.org/project/kernels/0.11.7/#files) · [PyPI · 0.12.0 · 2026-01-24](https://pypi.org/project/kernels/0.12.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `lockfile` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?

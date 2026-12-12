---
title: "kernels 0.16.1 · utils.get_kernel adds the named parameter check_arch"
description: "Comparing the 0.16.0 and 0.16.1 Python distributions reveals a change to utils.get_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/kernels/0.16.1/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.16.0 和 0.16.1 两份 Python 发行文件，utils.get_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.16.0 with 0.16.1

Compare the signature of `kernels.utils.get_kernel` in 0.16.0 and 0.16.1. Start with the arguments your application passes by name.

- New named parameters · `check_arch`

## Inspect both wheels

The comparison uses `kernels-0.16.0-py3-none-any.whl` and `kernels-0.16.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.16.0-py3-none-any.whl" "kernels.utils.get_kernel"
python inspect_ai_wheel.py "kernels-0.16.1-py3-none-any.whl" "kernels.utils.get_kernel"
```

[PyPI · 0.16.0 · 2026-06-26](https://pypi.org/project/kernels/0.16.0/#files) · [PyPI · 0.16.1 · 2026-08-24](https://pypi.org/project/kernels/0.16.1/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `check_arch` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `get_kernel` use when you omit `check_arch` in 0.16.1? Which observable result would you compare with 0.16.0?

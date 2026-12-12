---
title: "kernels 0.13.0 · utils.load_kernel adds the named parameter backend"
description: "Comparing the 0.12.3 and 0.13.0 Python distributions reveals a change to utils.load_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-10", "source": "https://pypi.org/project/kernels/0.13.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.12.3 和 0.13.0 两份 Python 发行文件，utils.load_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.12.3 with 0.13.0

Compare the signature of `kernels.utils.load_kernel` in 0.12.3 and 0.13.0. Start with the arguments your application passes by name.

- New named parameters · `backend`

## Inspect both wheels

The comparison uses `kernels-0.12.3-py3-none-any.whl` and `kernels-0.13.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.12.3-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.13.0-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.12.3 · 2026-03-20](https://pypi.org/project/kernels/0.12.3/#files) · [PyPI · 0.13.0 · 2026-04-10](https://pypi.org/project/kernels/0.13.0/#files)

## A regression check for your project

Take a working 0.12.3 call to `load_kernel` and repeat it on 0.13.0 with the same arguments. Then pass `backend` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.13.0.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `backend` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `load_kernel` use when you omit `backend` in 0.13.0? Which observable result would you compare with 0.12.3?

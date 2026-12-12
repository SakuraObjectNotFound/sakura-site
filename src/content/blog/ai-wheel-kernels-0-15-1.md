---
title: "kernels 0.15.1 · utils.load_kernel adds the named parameter revision"
description: "Comparing the 0.14.1 and 0.15.1 Python distributions reveals a change to utils.load_kernel. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-29", "source": "https://pypi.org/project/kernels/0.15.1/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.14.1 和 0.15.1 两份 Python 发行文件，utils.load_kernel 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `kernels.utils.load_kernel` shows the following differences.

- New named parameters · `revision`

## How to check the evidence

The comparison uses `kernels-0.14.1-py3-none-any.whl` and `kernels-0.15.1-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.14.1-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.15.1-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.14.1 · 2026-05-14](https://pypi.org/project/kernels/0.14.1/#files) · [PyPI · 0.15.1 · 2026-05-29](https://pypi.org/project/kernels/0.15.1/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `revision` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?

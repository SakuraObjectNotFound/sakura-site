---
title: "kernels 0.18.0 · load.get_kernel_with_resolver adds the named parameter kernel_validator"
description: "Comparing the 0.17.2 and 0.18.0 Python distributions reveals a change to load.get_kernel_with_resolver. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://pypi.org/project/kernels/0.18.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.17.2 和 0.18.0 两份 Python 发行文件，load.get_kernel_with_resolver 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `kernels.load.get_kernel_with_resolver` shows the following differences.

- New named parameters · `kernel_validator`
- New names without a default · `kernel_validator`

## How to check the evidence

The comparison uses `kernels-0.17.2-cp314-cp314t-win32.whl` and `kernels-0.18.0-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.17.2-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
python inspect_ai_wheel.py "kernels-0.18.0-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
```

[PyPI · 0.17.2 · 2026-10-02](https://pypi.org/project/kernels/0.17.2/#files) · [PyPI · 0.18.0 · 2026-10-28](https://pypi.org/project/kernels/0.18.0/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `kernel_validator` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?

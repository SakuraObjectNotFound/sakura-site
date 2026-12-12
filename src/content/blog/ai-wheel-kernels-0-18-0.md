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
updatedDate: 2026-12-12
---

## Comparing 0.17.2 with 0.18.0

Compare the signature of `kernels.load.get_kernel_with_resolver` in 0.17.2 and 0.18.0. Start with the arguments your application passes by name.

- New named parameters · `kernel_validator`
- New names without a default · `kernel_validator`

## Inspect both wheels

The comparison uses `kernels-0.17.2-cp314-cp314t-win32.whl` and `kernels-0.18.0-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.17.2-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
python inspect_ai_wheel.py "kernels-0.18.0-cp314-cp314t-win32.whl" "kernels.load.get_kernel_with_resolver"
```

[PyPI · 0.17.2 · 2026-10-02](https://pypi.org/project/kernels/0.17.2/#files) · [PyPI · 0.18.0 · 2026-10-28](https://pypi.org/project/kernels/0.18.0/#files)

## A regression check for your project

Find a call to `get_kernel_with_resolver` in your tests that worked with 0.17.2. Bind its arguments against the 0.18.0 signature. Record where `kernel_validator` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `kernel_validator` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `kernel_validator`? What should happen if it reaches `get_kernel_with_resolver` without that value?

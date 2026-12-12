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
updatedDate: 2026-12-12
---

## Comparing 0.11.7 with 0.12.0

Compare the signature of `kernels.utils.load_kernel` in 0.11.7 and 0.12.0. Start with the arguments your application passes by name.

- New names without a default · `lockfile`

## Inspect both wheels

The comparison uses `kernels-0.11.7-py3-none-any.whl` and `kernels-0.12.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.11.7-py3-none-any.whl" "kernels.utils.load_kernel"
python inspect_ai_wheel.py "kernels-0.12.0-py3-none-any.whl" "kernels.utils.load_kernel"
```

[PyPI · 0.11.7 · 2026-01-08](https://pypi.org/project/kernels/0.11.7/#files) · [PyPI · 0.12.0 · 2026-01-24](https://pypi.org/project/kernels/0.12.0/#files)

## A regression check for your project

Find a call to `load_kernel` in your tests that worked with 0.11.7. Bind its arguments against the 0.12.0 signature. Record where `lockfile` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-01/)

## Reflections

I would record whether the caller supplies `lockfile` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `lockfile`? What should happen if it reaches `load_kernel` without that value?

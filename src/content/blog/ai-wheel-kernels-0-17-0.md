---
title: "kernels 0.17.0 · layer.use_kernel_forward_from_hub adds the named parameter condition"
description: "Comparing the 0.16.1 and 0.17.0 Python distributions reveals a change to layer.use_kernel_forward_from_hub. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-14", "source": "https://pypi.org/project/kernels/0.17.0/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.16.1 和 0.17.0 两份 Python 发行文件，layer.use_kernel_forward_from_hub 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 0.16.1 with 0.17.0

Compare the signature of `kernels.layer.layer.use_kernel_forward_from_hub` in 0.16.1 and 0.17.0. Start with the arguments your application passes by name.

- New named parameters · `condition`

## Inspect both wheels

The comparison uses `kernels-0.16.1-py3-none-any.whl` and `kernels-0.17.0-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.16.1-py3-none-any.whl" "kernels.layer.layer.use_kernel_forward_from_hub"
python inspect_ai_wheel.py "kernels-0.17.0-cp314-cp314t-win32.whl" "kernels.layer.layer.use_kernel_forward_from_hub"
```

[PyPI · 0.16.1 · 2026-08-24](https://pypi.org/project/kernels/0.16.1/#files) · [PyPI · 0.17.0 · 2026-09-14](https://pypi.org/project/kernels/0.17.0/#files)

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `condition` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `use_kernel_forward_from_hub` use when you omit `condition` in 0.17.0? Which observable result would you compare with 0.16.1?

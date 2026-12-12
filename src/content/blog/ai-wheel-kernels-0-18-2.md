---
title: "kernels 0.18.2 · layer.kernelize_layer adds the named parameter device_index"
description: "Comparing the 0.17.3 and 0.18.2 Python distributions reveals a change to layer.kernelize_layer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-09", "source": "https://pypi.org/project/kernels/0.18.2/#files", "publisher": "kernels · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 kernels 的 0.17.3 和 0.18.2 两份 Python 发行文件，layer.kernelize_layer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `kernels.layer.layer.kernelize_layer` shows the following differences.

- New named parameters · `device_index`

## How to check the evidence

The comparison uses `kernels-0.17.3-cp314-cp314t-win32.whl` and `kernels-0.18.2-cp314-cp314t-win32.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "kernels-0.17.3-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
python inspect_ai_wheel.py "kernels-0.18.2-cp314-cp314t-win32.whl" "kernels.layer.layer.kernelize_layer"
```

[PyPI · 0.17.3 · 2026-11-03](https://pypi.org/project/kernels/0.17.3/#files) · [PyPI · 0.18.2 · 2026-11-09](https://pypi.org/project/kernels/0.18.2/#files)

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `device_index` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which existing environment record or minimal input would you retain when checking the change to layer.kernelize_layer before release?

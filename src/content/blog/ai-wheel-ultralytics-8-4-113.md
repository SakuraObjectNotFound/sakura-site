---
title: "ultralytics 8.4.113 · BaseModel.predict drops the named parameter visualize"
description: "Comparing the 8.4.112 and 8.4.113 Python distributions reveals a change to BaseModel.predict. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-30", "source": "https://pypi.org/project/ultralytics/8.4.113/#files", "publisher": "ultralytics · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 ultralytics 的 8.4.112 和 8.4.113 两份 Python 发行文件，BaseModel.predict 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 8.4.112 with 8.4.113

Compare the signature of `ultralytics.nn.tasks.BaseModel.predict` in 8.4.112 and 8.4.113. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `visualize`

## Inspect both wheels

The comparison uses `ultralytics-8.4.112-py3-none-any.whl` and `ultralytics-8.4.113-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "ultralytics-8.4.112-py3-none-any.whl" "ultralytics.nn.tasks.BaseModel.predict"
python inspect_ai_wheel.py "ultralytics-8.4.113-py3-none-any.whl" "ultralytics.nn.tasks.BaseModel.predict"
```

[PyPI · 8.4.112 · 2026-07-29](https://pypi.org/project/ultralytics/8.4.112/#files) · [PyPI · 8.4.113 · 2026-07-30](https://pypi.org/project/ultralytics/8.4.113/#files)

## A regression check for your project

Search your call sites for `visualize`. Trace one value through the wrapper down to `predict`. Test the call with the same input on 8.4.112 and 8.4.113, and check where each version consumes that value.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `visualize` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `visualize` go when you replay a call to `predict` against 8.4.113? Check the wrapper as well as the function signature.

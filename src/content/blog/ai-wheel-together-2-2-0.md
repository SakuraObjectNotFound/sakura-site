---
title: "together 2.2.0 · EvalsResource.list drops the named parameter user_id"
description: "Comparing the 2.1.1 and 2.2.0 Python distributions reveals a change to EvalsResource.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-19", "source": "https://pypi.org/project/together/2.2.0/#files", "publisher": "together · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 together 的 2.1.1 和 2.2.0 两份 Python 发行文件，EvalsResource.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 2.1.1 with 2.2.0

Compare the signature of `together.resources.evals.EvalsResource.list` in 2.1.1 and 2.2.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `user_id`

## Inspect both wheels

The comparison uses `together-2.1.1-py3-none-any.whl` and `together-2.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "together-2.1.1-py3-none-any.whl" "together.resources.evals.EvalsResource.list"
python inspect_ai_wheel.py "together-2.2.0-py3-none-any.whl" "together.resources.evals.EvalsResource.list"
```

[PyPI · 2.1.1 · 2026-02-12](https://pypi.org/project/together/2.1.1/#files) · [PyPI · 2.2.0 · 2026-02-19](https://pypi.org/project/together/2.2.0/#files)

## A regression check for your project

Search your call sites for `user_id`. Trace one value through the wrapper down to `list`. Test the call with the same input on 2.1.1 and 2.2.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `user_id` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `user_id` go when you replay a call to `list` against 2.2.0? Check the wrapper as well as the function signature.

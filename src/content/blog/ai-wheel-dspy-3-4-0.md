---
title: "dspy 3.4.0 · BaseLM.acall drops the named parameter request"
description: "Comparing the 3.3.1 and 3.4.0 Python distributions reveals a change to BaseLM.acall. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-09-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-25", "source": "https://pypi.org/project/dspy/3.4.0/#files", "publisher": "dspy · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
summaryZh: "对照 dspy 的 3.3.1 和 3.4.0 两份 Python 发行文件，BaseLM.acall 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.3.1 with 3.4.0

Compare the signature of `dspy.clients.base_lm.BaseLM.acall` in 3.3.1 and 3.4.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `request`

## Inspect both wheels

The comparison uses `dspy-3.3.1-py3-none-any.whl` and `dspy-3.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "dspy-3.3.1-py3-none-any.whl" "dspy.clients.base_lm.BaseLM.acall"
python inspect_ai_wheel.py "dspy-3.4.0-py3-none-any.whl" "dspy.clients.base_lm.BaseLM.acall"
```

[PyPI · 3.3.1 · 2026-08-21](https://pypi.org/project/dspy/3.3.1/#files) · [PyPI · 3.4.0 · 2026-09-25](https://pypi.org/project/dspy/3.4.0/#files)

## A regression check for your project

Search your call sites for `request`. Trace one value through the wrapper down to `acall`. Test the call with the same input on 3.3.1 and 3.4.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would record whether the caller supplies `request` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `request` go when you replay a call to `acall` against 3.4.0? Check the wrapper as well as the function signature.

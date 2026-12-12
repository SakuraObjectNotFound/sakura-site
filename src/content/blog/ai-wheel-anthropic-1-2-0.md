---
title: "anthropic 1.2.0 · Files.list adds the named parameter ids"
description: "Comparing the 1.1.0 and 1.2.0 Python distributions reveals a change to Files.list. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/anthropic/1.2.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 anthropic 的 1.1.0 和 1.2.0 两份 Python 发行文件，Files.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.1.0 with 1.2.0

Compare the signature of `anthropic.resources.beta.files.Files.list` in 1.1.0 and 1.2.0. Start with the arguments your application passes by name.

- New named parameters · `ids`, `page`
- Names found only in the earlier definition · `after_id`, `before_id`

## Inspect both wheels

The comparison uses `anthropic-1.1.0-py3-none-any.whl` and `anthropic-1.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "anthropic-1.1.0-py3-none-any.whl" "anthropic.resources.beta.files.Files.list"
python inspect_ai_wheel.py "anthropic-1.2.0-py3-none-any.whl" "anthropic.resources.beta.files.Files.list"
```

[PyPI · 1.1.0 · 2026-08-26](https://pypi.org/project/anthropic/1.1.0/#files) · [PyPI · 1.2.0 · 2026-08-27](https://pypi.org/project/anthropic/1.2.0/#files)

## A regression check for your project

Search your call sites for `after_id`. Trace one value through the wrapper down to `list`. Test the call with the same input on 1.1.0 and 1.2.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `ids` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `after_id` go when you replay a call to `list` against 1.2.0? Check the wrapper as well as the function signature.

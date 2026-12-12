---
title: "nltk 3.10.4 · toolbox.remove_blanks adds the named parameter _depth"
description: "Comparing the 3.10.3 and 3.10.4 Python distributions reveals a change to toolbox.remove_blanks. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/nltk/3.10.4/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 nltk 的 3.10.3 和 3.10.4 两份 Python 发行文件，toolbox.remove_blanks 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `nltk.toolbox.remove_blanks` shows the following differences.

- New named parameters · `_depth`, `max_depth`

## How to check the evidence

The comparison uses `nltk-3.10.3-py3-none-any.whl` and `nltk-3.10.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "nltk-3.10.3-py3-none-any.whl" "nltk.toolbox.remove_blanks"
python inspect_ai_wheel.py "nltk-3.10.4-py3-none-any.whl" "nltk.toolbox.remove_blanks"
```

[PyPI · 3.10.3 · 2026-08-12](https://pypi.org/project/nltk/3.10.3/#files) · [PyPI · 3.10.4 · 2026-10-21](https://pypi.org/project/nltk/3.10.4/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `_depth` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?

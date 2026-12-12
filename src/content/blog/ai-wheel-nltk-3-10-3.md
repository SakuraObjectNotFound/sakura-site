---
title: "nltk 3.10.3 · internals.java adds the named parameter trusted_raw_options"
description: "Comparing the 3.10.2 and 3.10.3 Python distributions reveals a change to internals.java. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-12", "source": "https://pypi.org/project/nltk/3.10.3/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 nltk 的 3.10.2 和 3.10.3 两份 Python 发行文件，internals.java 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.10.2 with 3.10.3

Compare the signature of `nltk.internals.java` in 3.10.2 and 3.10.3. Start with the arguments your application passes by name.

- New named parameters · `trusted_raw_options`

## Inspect both wheels

The comparison uses `nltk-3.10.2-py3-none-any.whl` and `nltk-3.10.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "nltk-3.10.2-py3-none-any.whl" "nltk.internals.java"
python inspect_ai_wheel.py "nltk-3.10.3-py3-none-any.whl" "nltk.internals.java"
```

[PyPI · 3.10.2 · 2026-08-05](https://pypi.org/project/nltk/3.10.2/#files) · [PyPI · 3.10.3 · 2026-08-12](https://pypi.org/project/nltk/3.10.3/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `trusted_raw_options` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `java` use when you omit `trusted_raw_options` in 3.10.3? Which observable result would you compare with 3.10.2?

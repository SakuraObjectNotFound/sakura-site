---
title: "nltk 3.9.4 · texttiling.demo adds the named parameter similarity_method"
description: "Comparing the 3.9.3 and 3.9.4 Python distributions reveals a change to texttiling.demo. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-24", "source": "https://pypi.org/project/nltk/3.9.4/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 nltk 的 3.9.3 和 3.9.4 两份 Python 发行文件，texttiling.demo 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 3.9.3 with 3.9.4

Compare the signature of `nltk.tokenize.texttiling.demo` in 3.9.3 and 3.9.4. Start with the arguments your application passes by name.

- New named parameters · `similarity_method`

## Inspect both wheels

The comparison uses `nltk-3.9.3-py3-none-any.whl` and `nltk-3.9.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "nltk-3.9.3-py3-none-any.whl" "nltk.tokenize.texttiling.demo"
python inspect_ai_wheel.py "nltk-3.9.4-py3-none-any.whl" "nltk.tokenize.texttiling.demo"
```

[PyPI · 3.9.3 · 2026-02-24](https://pypi.org/project/nltk/3.9.3/#files) · [PyPI · 3.9.4 · 2026-03-24](https://pypi.org/project/nltk/3.9.4/#files)

## A regression check for your project

Take a working 3.9.3 call to `demo` and repeat it on 3.9.4 with the same arguments. Then pass `similarity_method` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.9.4.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `similarity_method` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `demo` use when you omit `similarity_method` in 3.9.4? Which observable result would you compare with 3.9.3?

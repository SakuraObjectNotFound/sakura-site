---
title: "nltk 3.10.0 · TokenSearcher.findall adds the named parameter timeout"
description: "Comparing the 3.9.4 and 3.10.0 Python distributions reveals a change to TokenSearcher.findall. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-07-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-08", "source": "https://pypi.org/project/nltk/3.10.0/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 nltk 的 3.9.4 和 3.10.0 两份 Python 发行文件，TokenSearcher.findall 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `nltk.text.TokenSearcher.findall` shows the following differences.

- New named parameters · `timeout`

## How to check the evidence

The comparison uses `nltk-3.9.4-py3-none-any.whl` and `nltk-3.10.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "nltk-3.9.4-py3-none-any.whl" "nltk.text.TokenSearcher.findall"
python inspect_ai_wheel.py "nltk-3.10.0-py3-none-any.whl" "nltk.text.TokenSearcher.findall"
```

[PyPI · 3.9.4 · 2026-03-24](https://pypi.org/project/nltk/3.9.4/#files) · [PyPI · 3.10.0 · 2026-07-08](https://pypi.org/project/nltk/3.10.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would record whether the caller supplies `timeout` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

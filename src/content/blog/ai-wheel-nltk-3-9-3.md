---
title: "nltk 3.9.3 · util.filestring adds the named parameter allowed_dir"
description: "Comparing the 3.9.2 and 3.9.3 Python distributions reveals a change to util.filestring. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/nltk/3.9.3/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 nltk 的 3.9.2 和 3.9.3 两份 Python 发行文件，util.filestring 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `nltk.util.filestring` shows the following differences.

- New named parameters · `allowed_dir`

## How to check the evidence

The comparison uses `nltk-3.9.2-py3-none-any.whl` and `nltk-3.9.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "nltk-3.9.2-py3-none-any.whl" "nltk.util.filestring"
python inspect_ai_wheel.py "nltk-3.9.3-py3-none-any.whl" "nltk.util.filestring"
```

[PyPI · 3.9.2 · 2025-10-01](https://pypi.org/project/nltk/3.9.2/#files) · [PyPI · 3.9.3 · 2026-02-24](https://pypi.org/project/nltk/3.9.3/#files)

## A regression exercise for the application

Use a tiny file with an empty field. Keep the original bytes and parsed values, then write the record out and read it back.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `allowed_dir` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

At which step could an empty string, a missing field and an explicit null become indistinguishable?

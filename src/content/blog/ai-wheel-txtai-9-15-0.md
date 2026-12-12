---
title: "txtai 9.15.0 · Vectors.batch adds the named parameter checksums"
description: "Comparing the 9.14.0 and 9.15.0 Python distributions reveals a change to Vectors.batch. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://pypi.org/project/txtai/9.15.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 txtai 的 9.14.0 和 9.15.0 两份 Python 发行文件，Vectors.batch 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 9.14.0 with 9.15.0

Compare the signature of `txtai.vectors.base.Vectors.batch` in 9.14.0 and 9.15.0. Start with the arguments your application passes by name.

- New named parameters · `checksums`
- New names without a default · `checksums`

## Inspect both wheels

The comparison uses `txtai-9.14.0-py3-none-any.whl` and `txtai-9.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "txtai-9.14.0-py3-none-any.whl" "txtai.vectors.base.Vectors.batch"
python inspect_ai_wheel.py "txtai-9.15.0-py3-none-any.whl" "txtai.vectors.base.Vectors.batch"
```

[PyPI · 9.14.0 · 2026-10-06](https://pypi.org/project/txtai/9.14.0/#files) · [PyPI · 9.15.0 · 2026-11-23](https://pypi.org/project/txtai/9.15.0/#files)

## A regression check for your project

Find a call to `batch` in your tests that worked with 9.14.0. Bind its arguments against the 9.15.0 signature. Record where `checksums` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `checksums` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `checksums`? What should happen if it reaches `batch` without that value?

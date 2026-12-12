---
title: "sentence-transformers 5.3.0 · ContrastiveTensionLoss.forward makes this parameter optional: labels"
description: "Comparing the 5.2.3 and 5.3.0 Python distributions reveals a change to ContrastiveTensionLoss.forward. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-03-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-12", "source": "https://pypi.org/project/sentence-transformers/5.3.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 的 5.2.3 和 5.3.0 两份 Python 发行文件，ContrastiveTensionLoss.forward 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.2.3 with 5.3.0

Compare the signature of `sentence_transformers.losses.ContrastiveTensionLoss.ContrastiveTensionLoss.forward` in 5.2.3 and 5.3.0. Start with the arguments your application passes by name.

- Names formerly required in the definition · `labels`

## Inspect both wheels

The comparison uses `sentence_transformers-5.2.3-py3-none-any.whl` and `sentence_transformers-5.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.2.3-py3-none-any.whl" "sentence_transformers.losses.ContrastiveTensionLoss.ContrastiveTensionLoss.forward"
python inspect_ai_wheel.py "sentence_transformers-5.3.0-py3-none-any.whl" "sentence_transformers.losses.ContrastiveTensionLoss.ContrastiveTensionLoss.forward"
```

[PyPI · 5.2.3 · 2026-02-17](https://pypi.org/project/sentence-transformers/5.2.3/#files) · [PyPI · 5.3.0 · 2026-03-12](https://pypi.org/project/sentence-transformers/5.3.0/#files)

## A regression check for your project

In two separate environments, follow the import path your application uses to reach `forward`. Record which object each release exposes there. If the lookup succeeds, inspect its signature before running an example with local data.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would record whether the caller supplies `labels` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `forward` use when you omit `labels` in 5.3.0? Which observable result would you compare with 5.2.3?

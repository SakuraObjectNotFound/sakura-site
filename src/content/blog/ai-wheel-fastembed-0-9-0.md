---
title: "fastembed 0.9.0 · TextEmbedding.add_custom_model adds the named parameter output_name"
description: "Comparing the 0.8.1 and 0.9.0 Python distributions reveals a change to TextEmbedding.add_custom_model. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-07", "source": "https://pypi.org/project/fastembed/0.9.0/#files", "publisher": "fastembed · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 fastembed 的 0.8.1 和 0.9.0 两份 Python 发行文件，TextEmbedding.add_custom_model 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `fastembed.text.text_embedding.TextEmbedding.add_custom_model` shows the following differences.

- New named parameters · `output_name`

## How to check the evidence

The comparison uses `fastembed-0.8.1-py3-none-any.whl` and `fastembed-0.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "fastembed-0.8.1-py3-none-any.whl" "fastembed.text.text_embedding.TextEmbedding.add_custom_model"
python inspect_ai_wheel.py "fastembed-0.9.0-py3-none-any.whl" "fastembed.text.text_embedding.TextEmbedding.add_custom_model"
```

[PyPI · 0.8.1 · 2026-09-22](https://pypi.org/project/fastembed/0.8.1/#files) · [PyPI · 0.9.0 · 2026-10-07](https://pypi.org/project/fastembed/0.9.0/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `output_name` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

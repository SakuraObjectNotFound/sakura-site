---
title: "cohere 5.20.6 · Client.embed adds the named parameter output_dimension"
description: "Comparing the 5.20.5 and 5.20.6 Python distributions reveals a change to Client.embed. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-02-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-18", "source": "https://pypi.org/project/cohere/5.20.6/#files", "publisher": "cohere · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
summaryZh: "对照 cohere 的 5.20.5 和 5.20.6 两份 Python 发行文件，Client.embed 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `cohere.manually_maintained.cohere_aws.client.Client.embed` shows the following differences.

- New named parameters · `output_dimension`, `embedding_types`

## How to check the evidence

The comparison uses `cohere-5.20.5-py3-none-any.whl` and `cohere-5.20.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-5.20.5-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
python inspect_ai_wheel.py "cohere-5.20.6-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
```

[PyPI · 5.20.5 · 2026-02-11](https://pypi.org/project/cohere/5.20.5/#files) · [PyPI · 5.20.6 · 2026-02-18](https://pypi.org/project/cohere/5.20.6/#files)

## A regression exercise for the application

Query a three-passage collection with two paraphrases and keep the returned IDs in order.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `output_dimension` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If both queries find the same material, which aspect of the result might still change?

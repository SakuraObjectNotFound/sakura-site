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
updatedDate: 2026-12-12
---

## Comparing 5.20.5 with 5.20.6

Compare the signature of `cohere.manually_maintained.cohere_aws.client.Client.embed` in 5.20.5 and 5.20.6. Start with the arguments your application passes by name.

- New named parameters · `output_dimension`, `embedding_types`

## Inspect both wheels

The comparison uses `cohere-5.20.5-py3-none-any.whl` and `cohere-5.20.6-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "cohere-5.20.5-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
python inspect_ai_wheel.py "cohere-5.20.6-py3-none-any.whl" "cohere.manually_maintained.cohere_aws.client.Client.embed"
```

[PyPI · 5.20.5 · 2026-02-11](https://pypi.org/project/cohere/5.20.5/#files) · [PyPI · 5.20.6 · 2026-02-18](https://pypi.org/project/cohere/5.20.6/#files)

## A regression check for your project

Take a working 5.20.5 call to `embed` and repeat it on 5.20.6 with the same arguments. Then pass `output_dimension` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 5.20.6.

[This month in AI](/ai/month/2026-02/)

## Reflections

I would record whether the caller supplies `output_dimension` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `embed` use when you omit `output_dimension` in 5.20.6? Which observable result would you compare with 5.20.5?

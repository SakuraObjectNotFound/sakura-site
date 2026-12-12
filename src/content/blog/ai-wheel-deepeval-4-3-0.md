---
title: "deepeval 4.3.0 · OpenAIModel.generate_samples adds the named parameter audio"
description: "Comparing the 4.2.9 and 4.3.0 Python distributions reveals a change to OpenAIModel.generate_samples. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-10-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-15", "source": "https://pypi.org/project/deepeval/4.3.0/#files", "publisher": "deepeval · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "对照 deepeval 的 4.2.9 和 4.3.0 两份 Python 发行文件，OpenAIModel.generate_samples 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 4.2.9 with 4.3.0

Compare the signature of `deepeval.models.llms.openai_model.OpenAIModel.generate_samples` in 4.2.9 and 4.3.0. Start with the arguments your application passes by name.

- New named parameters · `audio`

## Inspect both wheels

The comparison uses `deepeval-4.2.9-py3-none-any.whl` and `deepeval-4.3.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "deepeval-4.2.9-py3-none-any.whl" "deepeval.models.llms.openai_model.OpenAIModel.generate_samples"
python inspect_ai_wheel.py "deepeval-4.3.0-py3-none-any.whl" "deepeval.models.llms.openai_model.OpenAIModel.generate_samples"
```

[PyPI · 4.2.9 · 2026-10-15](https://pypi.org/project/deepeval/4.2.9/#files) · [PyPI · 4.3.0 · 2026-10-15](https://pypi.org/project/deepeval/4.3.0/#files)

## A regression check for your project

Take a working 4.2.9 call to `generate_samples` and repeat it on 4.3.0 with the same arguments. Then pass `audio` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 4.3.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would record whether the caller supplies `audio` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `generate_samples` use when you omit `audio` in 4.3.0? Which observable result would you compare with 4.2.9?

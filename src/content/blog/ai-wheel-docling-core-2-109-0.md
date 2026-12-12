---
title: "docling-core 2.109.0 · HuggingFaceTokenizer.from_pretrained adds the named parameter artifacts_path"
description: "Comparing the 2.108.0 and 2.109.0 Python distributions reveals a change to HuggingFaceTokenizer.from_pretrained. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/docling-core/2.109.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "对照 docling-core 的 2.108.0 和 2.109.0 两份 Python 发行文件，HuggingFaceTokenizer.from_pretrained 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained` shows the following differences.

- New named parameters · `artifacts_path`

## How to check the evidence

The comparison uses `docling_core-2.108.0-py3-none-any.whl` and `docling_core-2.109.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained"
python inspect_ai_wheel.py "docling_core-2.109.0-py3-none-any.whl" "docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained"
```

[PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files) · [PyPI · 2.109.0 · 2026-12-01](https://pypi.org/project/docling-core/2.109.0/#files)

## A regression exercise for the application

Use a short reply delivered in three chunks. Record the first chunk, the completion signal and the assembled text.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `artifacts_path` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

If the final text arrives without a completion signal, how will the consumer know it has finished?

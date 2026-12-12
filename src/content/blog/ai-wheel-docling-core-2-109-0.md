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
updatedDate: 2026-12-12
---

## Comparing 2.108.0 with 2.109.0

Compare the signature of `docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained` in 2.108.0 and 2.109.0. Start with the arguments your application passes by name.

- New named parameters · `artifacts_path`

## Inspect both wheels

The comparison uses `docling_core-2.108.0-py3-none-any.whl` and `docling_core-2.109.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained"
python inspect_ai_wheel.py "docling_core-2.109.0-py3-none-any.whl" "docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained"
```

[PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files) · [PyPI · 2.109.0 · 2026-12-01](https://pypi.org/project/docling-core/2.109.0/#files)

## A regression check for your project

Take a working 2.108.0 call to `from_pretrained` and repeat it on 2.109.0 with the same arguments. Then pass `artifacts_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.109.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `artifacts_path` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

What value does `from_pretrained` use when you omit `artifacts_path` in 2.109.0? Which observable result would you compare with 2.108.0?

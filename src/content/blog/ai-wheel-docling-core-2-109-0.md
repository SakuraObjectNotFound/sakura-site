---
title: "docling-core 2.109.0 · HuggingFaceTokenizer.from_pretrained adds the named parameter artifacts_path"
description: "Meet the new arrival. Did it bring a default? docling-core 2.109.0 adds artifacts_path to the named parameters of HuggingFaceTokenizer.from_pretrained compared with 2.108.0."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://pypi.org/project/docling-core/2.109.0/#files", "publisher": "docling-core · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
summaryZh: "升级前先认认这位新同事，它有默认值吗？docling-core 2.108.0 → 2.109.0，HuggingFaceTokenizer.from_pretrained 新增显式参数 artifacts_path。"
updatedDate: 2026-12-12
---

## Comparing 2.108.0 with 2.109.0

Compare the signature of `docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained` in 2.108.0 and 2.109.0. Start with the arguments your application passes by name.

- New named parameters · `artifacts_path`

## Inspect both wheels

The comparison uses `docling_core-2.108.0-py3-none-any.whl` and `docling_core-2.109.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "docling_core-2.108.0-py3-none-any.whl" "docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained"
python inspect_ai_wheel.py "docling_core-2.109.0-py3-none-any.whl" "docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained"
```

[PyPI · 2.108.0 · 2026-11-20](https://pypi.org/project/docling-core/2.108.0/#files) · [PyPI · 2.109.0 · 2026-12-01](https://pypi.org/project/docling-core/2.109.0/#files)

## A regression check for your project

Take a working 2.108.0 call to `from_pretrained` and repeat it on 2.109.0 with the same arguments. Then pass `artifacts_path` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 2.109.0.

[This month in AI](/ai/month/2026-12/)

## Reflections

`docling_core.transforms.chunker.tokenizer.huggingface.HuggingFaceTokenizer.from_pretrained` gained `artifacts_path` with a default in 2.109.0. I would first replay the call used in 2.108.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `from_pretrained` use when you omit `artifacts_path` in 2.109.0? Which observable result would you compare with 2.108.0?

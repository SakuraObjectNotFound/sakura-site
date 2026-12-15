---
title: "fastembed 0.9.0 · TextEmbedding.add_custom_model adds the named parameter output_name"
description: "Two wheels on the table. Who got the extra seat? fastembed 0.9.0 adds output_name to the named parameters of TextEmbedding.add_custom_model compared with 0.8.1."
pubDate: 2026-10-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-07", "source": "https://pypi.org/project/fastembed/0.9.0/#files", "publisher": "fastembed · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "两份 wheel 摊在桌上，多出来的座位留给了谁？fastembed 0.8.1 → 0.9.0，TextEmbedding.add_custom_model 新增显式参数 output_name。"
updatedDate: 2026-12-12
---

## Comparing 0.8.1 with 0.9.0

Compare the signature of `fastembed.text.text_embedding.TextEmbedding.add_custom_model` in 0.8.1 and 0.9.0. Start with the arguments your application passes by name.

- New named parameters · `output_name`

## Inspect both wheels

The comparison uses `fastembed-0.8.1-py3-none-any.whl` and `fastembed-0.9.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "fastembed-0.8.1-py3-none-any.whl" "fastembed.text.text_embedding.TextEmbedding.add_custom_model"
python inspect_ai_wheel.py "fastembed-0.9.0-py3-none-any.whl" "fastembed.text.text_embedding.TextEmbedding.add_custom_model"
```

[PyPI · 0.8.1 · 2026-09-22](https://pypi.org/project/fastembed/0.8.1/#files) · [PyPI · 0.9.0 · 2026-10-07](https://pypi.org/project/fastembed/0.9.0/#files)

## A regression check for your project

Take a working 0.8.1 call to `add_custom_model` and repeat it on 0.9.0 with the same arguments. Then pass `output_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 0.9.0.

[This month in AI](/ai/month/2026-10/)

## Reflections

`fastembed.text.text_embedding.TextEmbedding.add_custom_model` gained `output_name` with a default in 0.9.0. I would first replay the call used in 0.8.1, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `add_custom_model` use when you omit `output_name` in 0.9.0? Which observable result would you compare with 0.8.1?

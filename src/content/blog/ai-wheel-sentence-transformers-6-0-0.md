---
title: "sentence-transformers 6.0.0 · SparseTripletEvaluator.embed_inputs adds the named parameter encode_fn_name"
description: "A new face on the parameter list. Can your wrapper pass it through? Compare SparseTripletEvaluator.embed_inputs in sentence-transformers 5.7.0 and 6.0.0. The newer signature names encode_fn_name explicitly."
pubDate: 2026-08-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-18", "source": "https://pypi.org/project/sentence-transformers/6.0.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。从 sentence-transformers 5.7.0 升到 6.0.0，encode_fn_name 出现在 SparseTripletEvaluator.embed_inputs 的显式形参里。"
updatedDate: 2026-12-12
---

## Comparing 5.7.0 with 6.0.0

Compare the signature of `sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs` in 5.7.0 and 6.0.0. Start with the arguments your application passes by name.

- New named parameters · `encode_fn_name`

## Inspect both wheels

The comparison uses `sentence_transformers-5.7.0-py3-none-any.whl` and `sentence_transformers-6.0.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.7.0-py3-none-any.whl" "sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs"
python inspect_ai_wheel.py "sentence_transformers-6.0.0-py3-none-any.whl" "sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs"
```

[PyPI · 5.7.0 · 2026-08-06](https://pypi.org/project/sentence-transformers/5.7.0/#files) · [PyPI · 6.0.0 · 2026-08-18](https://pypi.org/project/sentence-transformers/6.0.0/#files)

## A regression check for your project

Take a working 5.7.0 call to `embed_inputs` and repeat it on 6.0.0 with the same arguments. Then pass `encode_fn_name` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 6.0.0.

[This month in AI](/ai/month/2026-08/)

## Reflections

`sentence_transformers.sparse_encoder.evaluation.sparse_triplet.SparseTripletEvaluator.embed_inputs` gained `encode_fn_name` with a default in 6.0.0. I would first replay the call used in 5.7.0, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `embed_inputs` use when you omit `encode_fn_name` in 6.0.0? Which observable result would you compare with 5.7.0?

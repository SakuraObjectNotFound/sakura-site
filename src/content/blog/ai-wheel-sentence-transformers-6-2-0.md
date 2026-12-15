---
title: "sentence-transformers 6.2.0 · CrossEncoder.rank drops the named parameter apply_softmax"
description: "From sentence-transformers 6.1.0 to 6.2.0, CrossEncoder.rank drops apply_softmax from its explicit parameter list. Search for the old keyword to find callers using yesterday’s list."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/sentence-transformers/6.2.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "sentence-transformers 6.1.0 → 6.2.0，CrossEncoder.rank 不再显式列出 apply_softmax。搜一搜旧关键字，看看谁还拿着昨天的名单。"
updatedDate: 2026-12-12
---

## Comparing 6.1.0 with 6.2.0

Compare the signature of `sentence_transformers.cross_encoder.model.CrossEncoder.rank` in 6.1.0 and 6.2.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `apply_softmax`

## Inspect both wheels

The comparison uses `sentence_transformers-6.1.0-py3-none-any.whl` and `sentence_transformers-6.2.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "sentence_transformers-6.1.0-py3-none-any.whl" "sentence_transformers.cross_encoder.model.CrossEncoder.rank"
python inspect_ai_wheel.py "sentence_transformers-6.2.0-py3-none-any.whl" "sentence_transformers.cross_encoder.model.CrossEncoder.rank"
```

[PyPI · 6.1.0 · 2026-09-18](https://pypi.org/project/sentence-transformers/6.1.0/#files) · [PyPI · 6.2.0 · 2026-10-21](https://pypi.org/project/sentence-transformers/6.2.0/#files)

## A regression check for your project

Search your call sites for `apply_softmax`. Trace one value through the wrapper down to `rank`. Test the call with the same input on 6.1.0 and 6.2.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-10/)

## Reflections

For `sentence-transformers 6.2.0`, I would search configuration dictionaries for `apply_softmax`. The signature of `sentence_transformers.cross_encoder.model.CrossEncoder.rank` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `apply_softmax` go when you replay a call to `rank` against 6.2.0? Check the wrapper as well as the function signature.

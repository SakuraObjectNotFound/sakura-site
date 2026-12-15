---
title: "faiss-cpu 1.16.0 · Index.train drops the named parameter n"
description: "Search for the old keyword to find callers using yesterday’s list. From faiss-cpu 1.15.1 to 1.16.0, Index.train drops n from its explicit parameter list."
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/faiss-cpu/1.16.0/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "搜一搜旧关键字，看看谁还拿着昨天的名单。faiss-cpu 1.15.1 → 1.16.0，Index.train 不再显式列出 n。"
updatedDate: 2026-12-12
---

## Comparing 1.15.1 with 1.16.0

Compare the signature of `faiss.swigfaiss.Index.train` in 1.15.1 and 1.16.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `n`, `x`
- Names formerly required in the definition · `n`, `x`

## Inspect both wheels

The comparison uses `faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.Index.train"
python inspect_ai_wheel.py "faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
```

[PyPI · 1.15.1 · 2026-09-16](https://pypi.org/project/faiss-cpu/1.15.1/#files) · [PyPI · 1.16.0 · 2026-11-10](https://pypi.org/project/faiss-cpu/1.16.0/#files)

## A regression check for your project

Search your call sites for `n`. Trace one value through the wrapper down to `train`. Test the call with the same input on 1.15.1 and 1.16.0, and check where each version consumes that value.

[This month in AI](/ai/month/2026-11/)

## Reflections

For `faiss-cpu 1.16.0`, I would search configuration dictionaries for `n`. The signature of `faiss.swigfaiss.Index.train` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Which layer builds the arguments for `faiss.swigfaiss.Index.train`? What test would tell you whether it still controls `n` after the move from 1.15.1 to 1.16.0?

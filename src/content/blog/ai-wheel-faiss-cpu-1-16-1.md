---
title: "faiss-cpu 1.16.1 · Index.train adds the named parameter n"
description: "Comparing the 1.16.0 and 1.16.1 Python distributions reveals a change to Index.train. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-12-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-04", "source": "https://pypi.org/project/faiss-cpu/1.16.1/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 faiss-cpu 的 1.16.0 和 1.16.1 两份 Python 发行文件，Index.train 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.16.0 with 1.16.1

Compare the signature of `faiss.swigfaiss.Index.train` in 1.16.0 and 1.16.1. Start with the arguments your application passes by name.

- New named parameters · `n`, `x`
- New names without a default · `n`, `x`

## Inspect both wheels

The comparison uses `faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl` and `faiss_cpu-1.16.1-cp310-abi3-macosx_15_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
python inspect_ai_wheel.py "faiss_cpu-1.16.1-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
```

[PyPI · 1.16.0 · 2026-11-10](https://pypi.org/project/faiss-cpu/1.16.0/#files) · [PyPI · 1.16.1 · 2026-12-04](https://pypi.org/project/faiss-cpu/1.16.1/#files)

## A regression check for your project

Find a call to `train` in your tests that worked with 1.16.0. Bind its arguments against the 1.16.1 signature. Record where `n` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would keep one call to `faiss.swigfaiss.Index.train` that omits `n`. The 1.16.0 signature did not require it, but 1.16.1 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Which layer builds the arguments for `faiss.swigfaiss.Index.train`? What test would tell you whether it still controls `n` after the move from 1.16.0 to 1.16.1?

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

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
python inspect_ai_wheel.py "faiss_cpu-1.16.1-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
```

[PyPI · 1.16.0 · 2026-11-10](https://pypi.org/project/faiss-cpu/1.16.0/#files) · [PyPI · 1.16.1 · 2026-12-04](https://pypi.org/project/faiss-cpu/1.16.1/#files)

## A regression check for your project

Find a call to `train` in your tests that worked with 1.16.0. Bind its arguments against the 1.16.1 signature. Record where `n` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-12/)

## Reflections

I would record whether the caller supplies `n` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `n`? What should happen if it reaches `train` without that value?

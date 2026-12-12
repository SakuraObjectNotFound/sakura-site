---
title: "faiss-cpu 1.16.0 · Index.train drops the named parameter n"
description: "Comparing the 1.15.1 and 1.16.0 Python distributions reveals a change to Index.train. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-11-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-10", "source": "https://pypi.org/project/faiss-cpu/1.16.0/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 faiss-cpu 的 1.15.1 和 1.16.0 两份 Python 发行文件，Index.train 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `faiss.swigfaiss.Index.train` shows the following differences.

- Names found only in the earlier definition · `n`, `x`
- Names formerly required in the definition · `n`, `x`

## How to check the evidence

The comparison uses `faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.Index.train"
python inspect_ai_wheel.py "faiss_cpu-1.16.0-cp310-abi3-macosx_15_0_arm64.whl" "faiss.swigfaiss.Index.train"
```

[PyPI · 1.15.1 · 2026-09-16](https://pypi.org/project/faiss-cpu/1.15.1/#files) · [PyPI · 1.16.0 · 2026-11-10](https://pypi.org/project/faiss-cpu/1.16.0/#files)

## A regression exercise for the application

Fix a small batch and a seed. Save input order and the first output, then check the order before comparing repeated runs.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would record whether the caller supplies `n` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

How would you verify ordering when both versions receive the same records?

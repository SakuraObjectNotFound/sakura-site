---
title: "faiss-cpu 1.14.2 · MaskedInvertedLists.prefetch_lists adds the named parameter nlist_in"
description: "Comparing the 1.13.2 and 1.14.2 Python distributions reveals a change to MaskedInvertedLists.prefetch_lists. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/faiss-cpu/1.14.2/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 faiss-cpu 的 1.13.2 和 1.14.2 两份 Python 发行文件，MaskedInvertedLists.prefetch_lists 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
---

## What changed in the distributions

The definition of `faiss.swigfaiss.MaskedInvertedLists.prefetch_lists` shows the following differences.

- New named parameters · `nlist_in`
- Names found only in the earlier definition · `nlist`
- New names without a default · `nlist_in`
- Names formerly required in the definition · `nlist`

## How to check the evidence

The comparison uses `faiss_cpu-1.13.2-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.13.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.MaskedInvertedLists.prefetch_lists"
python inspect_ai_wheel.py "faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.MaskedInvertedLists.prefetch_lists"
```

[PyPI · 1.13.2 · 2025-12-24](https://pypi.org/project/faiss-cpu/1.13.2/#files) · [PyPI · 1.14.2 · 2026-05-22](https://pypi.org/project/faiss-cpu/1.14.2/#files)

## A regression exercise for the application

Use two images of different sizes, each carrying a coloured mark. Keep dimensions, order and returned coordinates in one record.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would record whether the caller supplies `nlist_in` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Which mark would reveal a row-and-column swap most quickly?

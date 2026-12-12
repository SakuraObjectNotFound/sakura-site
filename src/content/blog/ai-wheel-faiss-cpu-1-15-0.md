---
title: "faiss-cpu 1.15.0 · swigfaiss.get_extra_distance_computer drops the named parameter nb"
description: "Comparing the 1.14.3 and 1.15.0 Python distributions reveals a change to swigfaiss.get_extra_distance_computer. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-08-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-03", "source": "https://pypi.org/project/faiss-cpu/1.15.0/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 faiss-cpu 的 1.14.3 和 1.15.0 两份 Python 发行文件，swigfaiss.get_extra_distance_computer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 1.14.3 with 1.15.0

Compare the signature of `faiss.swigfaiss.get_extra_distance_computer` in 1.14.3 and 1.15.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `nb`
- Names formerly required in the definition · `nb`

## Inspect both wheels

The comparison uses `faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.get_extra_distance_computer"
python inspect_ai_wheel.py "faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.get_extra_distance_computer"
```

[PyPI · 1.14.3 · 2026-06-13](https://pypi.org/project/faiss-cpu/1.14.3/#files) · [PyPI · 1.15.0 · 2026-08-03](https://pypi.org/project/faiss-cpu/1.15.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

I would record whether the caller supplies `nb` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does `nb` go when you replay a call to `get_extra_distance_computer` against 1.15.0? Check the wrapper as well as the function signature.

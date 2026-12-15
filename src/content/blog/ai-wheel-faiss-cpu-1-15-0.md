---
title: "faiss-cpu 1.15.0 · swigfaiss.get_extra_distance_computer drops the named parameter nb"
description: "From faiss-cpu 1.14.3 to 1.15.0, swigfaiss.get_extra_distance_computer drops nb from its explicit parameter list. A vacant seat on the parameter list. Look for clues at the call site."
pubDate: 2026-08-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-03", "source": "https://pypi.org/project/faiss-cpu/1.15.0/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "faiss-cpu 1.14.3 → 1.15.0，swigfaiss.get_extra_distance_computer 不再显式列出 nb。参数表上空了个座，往调用处找找线索。"
updatedDate: 2026-12-12
---

## Comparing 1.14.3 with 1.15.0

Compare the signature of `faiss.swigfaiss.get_extra_distance_computer` in 1.14.3 and 1.15.0. Start with the arguments your application passes by name.

- Names found only in the earlier definition · `nb`
- Names formerly required in the definition · `nb`

## Inspect both wheels

The comparison uses `faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.get_extra_distance_computer"
python inspect_ai_wheel.py "faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.get_extra_distance_computer"
```

[PyPI · 1.14.3 · 2026-06-13](https://pypi.org/project/faiss-cpu/1.14.3/#files) · [PyPI · 1.15.0 · 2026-08-03](https://pypi.org/project/faiss-cpu/1.15.0/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

For `faiss-cpu 1.15.0`, I would search configuration dictionaries for `nb`. The signature of `faiss.swigfaiss.get_extra_distance_computer` omits that name. A search for the function alone can miss a caller that forwards `**options`.

## A question to consider

Where does `nb` go when you replay a call to `get_extra_distance_computer` against 1.15.0? Check the wrapper as well as the function signature.

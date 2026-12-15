---
title: "faiss-cpu 1.14.3 · VisitedTable.reserve adds the named parameter arg2"
description: "Take a before-and-after photo of the parameter list. This name stands out. faiss-cpu 1.14.3 adds arg2 to the named parameters of VisitedTable.reserve compared with 1.14.2."
pubDate: 2026-06-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-13", "source": "https://pypi.org/project/faiss-cpu/1.14.3/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "给参数表拍张前后对比照，这个名字很抢镜。faiss-cpu 1.14.2 → 1.14.3，VisitedTable.reserve 新增显式参数 arg2。"
updatedDate: 2026-12-12
---

## Comparing 1.14.2 with 1.14.3

Compare the signature of `faiss.swigfaiss.VisitedTable.reserve` in 1.14.2 and 1.14.3. Start with the arguments your application passes by name.

- New named parameters · `arg2`
- Names found only in the earlier definition · `n`
- New names without a default · `arg2`
- Names formerly required in the definition · `n`

## Inspect both wheels

The comparison uses `faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.VisitedTable.reserve"
python inspect_ai_wheel.py "faiss_cpu-1.14.3-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.VisitedTable.reserve"
```

[PyPI · 1.14.2 · 2026-05-22](https://pypi.org/project/faiss-cpu/1.14.2/#files) · [PyPI · 1.14.3 · 2026-06-13](https://pypi.org/project/faiss-cpu/1.14.3/#files)

[This month in AI](/ai/month/2026-06/)

## Reflections

`faiss.swigfaiss.VisitedTable.reserve` requires `arg2` in 1.14.3. The name `n` from 1.14.2 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `faiss.swigfaiss.VisitedTable.reserve`? What test would tell you whether it still controls `arg2` after the move from 1.14.2 to 1.14.3?

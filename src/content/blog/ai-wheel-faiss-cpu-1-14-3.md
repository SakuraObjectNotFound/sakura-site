---
title: "faiss-cpu 1.14.3 · VisitedTable.reserve adds the named parameter arg2"
description: "Comparing the 1.14.2 and 1.14.3 Python distributions reveals a change to VisitedTable.reserve. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-06-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-13", "source": "https://pypi.org/project/faiss-cpu/1.14.3/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "对照 faiss-cpu 的 1.14.2 和 1.14.3 两份 Python 发行文件，VisitedTable.reserve 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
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

---
title: "faiss-cpu 1.15.1 · RaBitQDistanceComputer.symmetric_dis adds the named parameter i"
description: "A quick code review puzzle. Which entry just got a name tag? RaBitQDistanceComputer.symmetric_dis names i explicitly in faiss-cpu 1.15.1. The 1.15.0 signature leaves it off the list."
pubDate: 2026-09-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-16", "source": "https://pypi.org/project/faiss-cpu/1.15.1/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "代码评审里的一道眼力题，哪一项刚有了名牌？RaBitQDistanceComputer.symmetric_dis 在 faiss-cpu 1.15.1 明列了 i，1.15.0 的签名没列这一项。"
updatedDate: 2026-12-12
---

## Comparing 1.15.0 with 1.15.1

Compare the signature of `faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis` in 1.15.0 and 1.15.1. Start with the arguments your application passes by name.

- New named parameters · `i`, `j`
- Names found only in the earlier definition · `arg2`, `arg3`
- New names without a default · `i`, `j`
- Names formerly required in the definition · `arg2`, `arg3`

## Inspect both wheels

The comparison uses `faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.15.0-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis"
python inspect_ai_wheel.py "faiss_cpu-1.15.1-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis"
```

[PyPI · 1.15.0 · 2026-08-03](https://pypi.org/project/faiss-cpu/1.15.0/#files) · [PyPI · 1.15.1 · 2026-09-16](https://pypi.org/project/faiss-cpu/1.15.1/#files)

## A regression check for your project

Find a call to `symmetric_dis` in your tests that worked with 1.15.0. Bind its arguments against the 1.15.1 signature. Record where `i` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-09/)

## Reflections

`faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis` requires `i` in 1.15.1. The name `arg2` from 1.15.0 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `faiss.swigfaiss.RaBitQDistanceComputer.symmetric_dis`? What test would tell you whether it still controls `i` after the move from 1.15.0 to 1.15.1?

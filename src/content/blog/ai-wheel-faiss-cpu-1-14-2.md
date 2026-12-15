---
title: "faiss-cpu 1.14.2 · MaskedInvertedLists.prefetch_lists adds the named parameter nlist_in"
description: "MaskedInvertedLists.prefetch_lists names nlist_in explicitly in faiss-cpu 1.14.2. The 1.13.2 signature leaves it off the list. A new face on the parameter list. Can your wrapper pass it through?"
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://pypi.org/project/faiss-cpu/1.14.2/#files", "publisher": "faiss-cpu · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "MaskedInvertedLists.prefetch_lists 在 faiss-cpu 1.14.2 明列了 nlist_in，1.13.2 的签名没列这一项。参数表有了新面孔，看看封装层能不能把它递进去。"
updatedDate: 2026-12-12
---

## Comparing 1.13.2 with 1.14.2

Compare the signature of `faiss.swigfaiss.MaskedInvertedLists.prefetch_lists` in 1.13.2 and 1.14.2. Start with the arguments your application passes by name.

- New named parameters · `nlist_in`
- Names found only in the earlier definition · `nlist`
- New names without a default · `nlist_in`
- Names formerly required in the definition · `nlist`

## Inspect both wheels

The comparison uses `faiss_cpu-1.13.2-cp310-abi3-macosx_14_0_arm64.whl` and `faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "faiss_cpu-1.13.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.MaskedInvertedLists.prefetch_lists"
python inspect_ai_wheel.py "faiss_cpu-1.14.2-cp310-abi3-macosx_14_0_arm64.whl" "faiss.swigfaiss.MaskedInvertedLists.prefetch_lists"
```

[PyPI · 1.13.2 · 2025-12-24](https://pypi.org/project/faiss-cpu/1.13.2/#files) · [PyPI · 1.14.2 · 2026-05-22](https://pypi.org/project/faiss-cpu/1.14.2/#files)

## A regression check for your project

Find a call to `prefetch_lists` in your tests that worked with 1.13.2. Bind its arguments against the 1.14.2 signature. Record where `nlist_in` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-05/)

## Reflections

`faiss.swigfaiss.MaskedInvertedLists.prefetch_lists` requires `nlist_in` in 1.14.2. The name `nlist` from 1.13.2 is absent from the new parameter list. I would trace what the caller put in the old argument before deciding whether that value belongs in the new one.

## A question to consider

Which layer builds the arguments for `faiss.swigfaiss.MaskedInvertedLists.prefetch_lists`? What test would tell you whether it still controls `nlist_in` after the move from 1.13.2 to 1.14.2?

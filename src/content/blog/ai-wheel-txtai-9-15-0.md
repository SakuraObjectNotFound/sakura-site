---
title: "txtai 9.15.0 · Vectors.batch adds the named parameter checksums"
description: "Wrote your own list of allowed arguments? Time to dust it off. txtai 9.15.0 adds checksums to the named parameters of Vectors.batch compared with 9.14.0."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://pypi.org/project/txtai/9.15.0/#files", "publisher": "txtai · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
summaryZh: "如果你手写过参数白名单，现在适合翻出来看看。txtai 9.14.0 → 9.15.0，Vectors.batch 新增显式参数 checksums。"
updatedDate: 2026-12-12
---

## Comparing 9.14.0 with 9.15.0

Compare the signature of `txtai.vectors.base.Vectors.batch` in 9.14.0 and 9.15.0. Start with the arguments your application passes by name.

- New named parameters · `checksums`
- New names without a default · `checksums`

## Inspect both wheels

The comparison uses `txtai-9.14.0-py3-none-any.whl` and `txtai-9.15.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "txtai-9.14.0-py3-none-any.whl" "txtai.vectors.base.Vectors.batch"
python inspect_ai_wheel.py "txtai-9.15.0-py3-none-any.whl" "txtai.vectors.base.Vectors.batch"
```

[PyPI · 9.14.0 · 2026-10-06](https://pypi.org/project/txtai/9.14.0/#files) · [PyPI · 9.15.0 · 2026-11-23](https://pypi.org/project/txtai/9.15.0/#files)

## A regression check for your project

Find a call to `batch` in your tests that worked with 9.14.0. Bind its arguments against the 9.15.0 signature. Record where `checksums` should come from, then add that input to the fixture and check the resulting call.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would keep one call to `txtai.vectors.base.Vectors.batch` that omits `checksums`. The 9.14.0 signature did not require it, but 9.15.0 does. A second call with a meaningful value helps separate argument binding from what the function actually does.

## A question to consider

Where does your caller get `checksums`? What should happen if it reaches `batch` without that value?

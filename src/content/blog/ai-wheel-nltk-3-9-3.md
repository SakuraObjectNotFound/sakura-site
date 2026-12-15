---
title: "nltk 3.9.3 · util.filestring adds the named parameter allowed_dir"
description: "util.filestring names allowed_dir explicitly in nltk 3.9.3. The 3.9.2 signature leaves it off the list. Zoom past the package name and into the signature to spot this one."
pubDate: 2026-02-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-24", "source": "https://pypi.org/project/nltk/3.9.3/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "util.filestring 在 nltk 3.9.3 明列了 allowed_dir，3.9.2 的签名没列这一项。只看包名看不出这点变化，放大到函数签名试试。"
updatedDate: 2026-12-12
---

## Comparing 3.9.2 with 3.9.3

Compare the signature of `nltk.util.filestring` in 3.9.2 and 3.9.3. Start with the arguments your application passes by name.

- New named parameters · `allowed_dir`

## Inspect both wheels

The comparison uses `nltk-3.9.2-py3-none-any.whl` and `nltk-3.9.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "nltk-3.9.2-py3-none-any.whl" "nltk.util.filestring"
python inspect_ai_wheel.py "nltk-3.9.3-py3-none-any.whl" "nltk.util.filestring"
```

[PyPI · 3.9.2 · 2025-10-01](https://pypi.org/project/nltk/3.9.2/#files) · [PyPI · 3.9.3 · 2026-02-24](https://pypi.org/project/nltk/3.9.3/#files)

## A regression check for your project

Take a working 3.9.2 call to `filestring` and repeat it on 3.9.3 with the same arguments. Then pass `allowed_dir` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.9.3.

[This month in AI](/ai/month/2026-02/)

## Reflections

`nltk.util.filestring` gained `allowed_dir` with a default in 3.9.3. I would first replay the call used in 3.9.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `filestring` use when you omit `allowed_dir` in 3.9.3? Which observable result would you compare with 3.9.2?

---
title: "nltk 3.10.3 · internals.java adds the named parameter trusted_raw_options"
description: "Before copying the new example, ask the old wheel if it knows the name. nltk 3.10.3 adds trusted_raw_options to the named parameters of internals.java compared with 3.10.2."
pubDate: 2026-08-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-12", "source": "https://pypi.org/project/nltk/3.10.3/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "复制新版示例之前，先问问旧包认不认这个名字。nltk 3.10.2 → 3.10.3，internals.java 新增显式参数 trusted_raw_options。"
updatedDate: 2026-12-12
---

## Comparing 3.10.2 with 3.10.3

Compare the signature of `nltk.internals.java` in 3.10.2 and 3.10.3. Start with the arguments your application passes by name.

- New named parameters · `trusted_raw_options`

## Inspect both wheels

The comparison uses `nltk-3.10.2-py3-none-any.whl` and `nltk-3.10.3-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "nltk-3.10.2-py3-none-any.whl" "nltk.internals.java"
python inspect_ai_wheel.py "nltk-3.10.3-py3-none-any.whl" "nltk.internals.java"
```

[PyPI · 3.10.2 · 2026-08-05](https://pypi.org/project/nltk/3.10.2/#files) · [PyPI · 3.10.3 · 2026-08-12](https://pypi.org/project/nltk/3.10.3/#files)

[This month in AI](/ai/month/2026-08/)

## Reflections

`nltk.internals.java` gained `trusted_raw_options` with a default in 3.10.3. I would first replay the call used in 3.10.2, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `java` use when you omit `trusted_raw_options` in 3.10.3? Which observable result would you compare with 3.10.2?

---
title: "nltk 3.9.4 · texttiling.demo adds the named parameter similarity_method"
description: "nltk 3.9.4 adds similarity_method to the named parameters of texttiling.demo compared with 3.9.3. Calling by name? Check your address book."
pubDate: 2026-03-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-24", "source": "https://pypi.org/project/nltk/3.9.4/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "nltk 3.9.3 → 3.9.4，texttiling.demo 新增显式参数 similarity_method。按名字传参的朋友，请核对一下通讯录。"
updatedDate: 2026-12-12
---

## Comparing 3.9.3 with 3.9.4

Compare the signature of `nltk.tokenize.texttiling.demo` in 3.9.3 and 3.9.4. Start with the arguments your application passes by name.

- New named parameters · `similarity_method`

## Inspect both wheels

The comparison uses `nltk-3.9.3-py3-none-any.whl` and `nltk-3.9.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "nltk-3.9.3-py3-none-any.whl" "nltk.tokenize.texttiling.demo"
python inspect_ai_wheel.py "nltk-3.9.4-py3-none-any.whl" "nltk.tokenize.texttiling.demo"
```

[PyPI · 3.9.3 · 2026-02-24](https://pypi.org/project/nltk/3.9.3/#files) · [PyPI · 3.9.4 · 2026-03-24](https://pypi.org/project/nltk/3.9.4/#files)

## A regression check for your project

Take a working 3.9.3 call to `demo` and repeat it on 3.9.4 with the same arguments. Then pass `similarity_method` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.9.4.

[This month in AI](/ai/month/2026-03/)

## Reflections

`nltk.tokenize.texttiling.demo` gained `similarity_method` with a default in 3.9.4. I would first replay the call used in 3.9.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

What value does `demo` use when you omit `similarity_method` in 3.9.4? Which observable result would you compare with 3.9.3?

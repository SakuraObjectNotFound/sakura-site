---
title: "nltk 3.10.4 · toolbox.remove_blanks adds the named parameter _depth"
description: "A new face on the parameter list. Can your wrapper pass it through? nltk 3.10.4 adds _depth to the named parameters of toolbox.remove_blanks compared with 3.10.3."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://pypi.org/project/nltk/3.10.4/#files", "publisher": "nltk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
summaryZh: "参数表有了新面孔，看看封装层能不能把它递进去。nltk 3.10.3 → 3.10.4，toolbox.remove_blanks 新增显式参数 _depth。"
updatedDate: 2026-12-12
---

## Comparing 3.10.3 with 3.10.4

Compare the signature of `nltk.toolbox.remove_blanks` in 3.10.3 and 3.10.4. Start with the arguments your application passes by name.

- New named parameters · `_depth`, `max_depth`

## Inspect both wheels

The comparison uses `nltk-3.10.3-py3-none-any.whl` and `nltk-3.10.4-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

```shell
python inspect_ai_wheel.py "nltk-3.10.3-py3-none-any.whl" "nltk.toolbox.remove_blanks"
python inspect_ai_wheel.py "nltk-3.10.4-py3-none-any.whl" "nltk.toolbox.remove_blanks"
```

[PyPI · 3.10.3 · 2026-08-12](https://pypi.org/project/nltk/3.10.3/#files) · [PyPI · 3.10.4 · 2026-10-21](https://pypi.org/project/nltk/3.10.4/#files)

## A regression check for your project

Take a working 3.10.3 call to `remove_blanks` and repeat it on 3.10.4 with the same arguments. Then pass `_depth` explicitly using a value allowed by the new signature. Record which result or side effect changes between the two runs on 3.10.4.

[This month in AI](/ai/month/2026-10/)

## Reflections

`nltk.toolbox.remove_blanks` gained `_depth` with a default in 3.10.4. I would first replay the call used in 3.10.3, then supply the new argument. That separates the effect of upgrading from the effect of choosing a value.

## A question to consider

Which layer builds the arguments for `nltk.toolbox.remove_blanks`? What test would tell you whether it still controls `_depth` after the move from 3.10.3 to 3.10.4?

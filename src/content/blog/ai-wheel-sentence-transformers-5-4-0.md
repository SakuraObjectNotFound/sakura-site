---
title: "sentence-transformers 5.4.0 · misc.fullname adds the named parameter obj"
description: "Comparing the 5.3.0 and 5.4.0 Python distributions reveals a change to misc.fullname. The source definitions identify the named parameters and which ones have no default."
pubDate: 2026-04-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-09", "source": "https://pypi.org/project/sentence-transformers/5.4.0/#files", "publisher": "sentence-transformers · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
summaryZh: "对照 sentence-transformers 的 5.3.0 和 5.4.0 两份 Python 发行文件，misc.fullname 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
updatedDate: 2026-12-12
---

## Comparing 5.3.0 with 5.4.0

Compare the signature of `sentence_transformers.util.misc.fullname` in 5.3.0 and 5.4.0. Start with the arguments your application passes by name.

- New named parameters · `obj`
- Names found only in the earlier definition · `o`
- New names without a default · `obj`
- Names formerly required in the definition · `o`

## Inspect both wheels

The comparison uses `sentence_transformers-5.3.0-py3-none-any.whl` and `sentence_transformers-5.4.0-py3-none-any.whl`. Findings refer to Python source or metadata in those specific artifacts.

Download the named wheels from their versioned file pages and place the [inspection script](/labs/inspect_ai_wheel.py) beside them. Run these commands with Python 3.10 or later. The script reads the archives directly.

```shell
python inspect_ai_wheel.py "sentence_transformers-5.3.0-py3-none-any.whl" "sentence_transformers.util.misc.fullname"
python inspect_ai_wheel.py "sentence_transformers-5.4.0-py3-none-any.whl" "sentence_transformers.util.misc.fullname"
```

[PyPI · 5.3.0 · 2026-03-12](https://pypi.org/project/sentence-transformers/5.3.0/#files) · [PyPI · 5.4.0 · 2026-04-09](https://pypi.org/project/sentence-transformers/5.4.0/#files)

[This month in AI](/ai/month/2026-04/)

## Reflections

I would record whether the caller supplies `obj` explicitly. The source signature covers this layer. Decorators, wrappers and runtime defaults need a separate application-level check.

## A question to consider

Where does your caller get `obj`? What should happen if it reaches `fullname` without that value?
